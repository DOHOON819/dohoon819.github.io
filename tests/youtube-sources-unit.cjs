const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const root = path.resolve(__dirname,'..');
  const source = fs.readFileSync(path.join(root,'youtube-recipes.js'),'utf8');
  const {YOUTUBE_RECIPES:picks,mergeYouTubeRecipes,isYouTubeRecipe} = await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  assert.equal(picks.length,4); assert.equal(new Set(picks.map(p=>p.id)).size,4);
  for (const pick of picks) {
    assert.match(pick.youtube_id,/^[a-zA-Z0-9_-]{11}$/);
    assert.equal(new URL(pick.source_url).hostname,'www.youtube.com');
    assert.equal(new URL(pick.source_url).searchParams.get('v'),pick.youtube_id);
    assert.equal(new URL(pick.image_url).hostname,'i.ytimg.com');
    assert.ok(pick.original_title && pick.channel);
    assert.equal(pick.video_url,null,'never rehost the source video');
    assert.equal(pick.cook_minutes,null,'do not invent duration');
    assert.deepEqual(pick.recipe_steps,[],'do not copy a full recipe or invent steps');
    assert.equal(isYouTubeRecipe(pick),true);
  }
  assert.equal(isYouTubeRecipe({...picks[0],youtube_id:'../untrusted'}),false);
  assert.equal(mergeYouTubeRecipes([...picks,{id:'real-community-post'}]).length,5);
  assert.ok(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('Only share photos, videos and text you created or have permission to use.'));
  console.log('PASS: four attributed originals, whitelisted IDs, direct thumbnails, no rehosting, no copied recipe body, no invented time and stable merging.');
})().catch(error=>{console.error(error);process.exitCode=1;});
