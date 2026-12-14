// Public, attributed recommendations. These are not posts by the original creators.
// Original YouTube metadata and playableInEmbed were checked on 2026-12-14.
// Never download/rehost the videos or invent preparation times/ingredient quantities.
const videos = [
  { youtube_id: 'nmLO04GfA0k', title: 'Egg fried rice',
    original_title: '한국에서 제일 많이 본 달걀볶음밥 레시피',
    description: 'A simple rice-and-egg meal from Paik Jong Won’s kitchen.',
    channel: '백종원 PAIK JONG WON', category: '간편식',
    keywords: '달걀 계란 볶음밥 간단 한식 rice egg quick Korean', group: 'easy' },
  { youtube_id: 'UUOpe_sTKzA', title: 'One-pan pasta, six ways',
    original_title: '[#편스토랑] 설거지거리1개뿐! 어남선생표 ‘원팬 파스타’ 레시피 모음🍳 kbscook | KBS 방송',
    description: 'Six one-pan pasta ideas from KBS, including milk-butter and tomato-butter pasta.',
    channel: 'KBS 한국방송', category: '면·파스타',
    keywords: '류수영 어남선생 원팬 파스타 우유 버터 토마토 간단 pasta easy', group: 'easy' },
  { youtube_id: 'G8qyuL_boO8', title: 'Chocolate-filled cookies',
    original_title: '초콜릿🤎러버를 위한 초콜릿을 품은 초코칩 쿠키 만들기 : Easy Chocolate-filled Chocolate Chip Cookies Recipe | Cooking tree',
    description: 'Classic and cocoa cookie dough with a chocolate centre. A baking project from Cooking tree.',
    channel: 'Cooking tree 쿠킹트리', category: '디저트',
    keywords: '초코칩 초콜릿 쿠키 홈베이킹 cookies baking dessert', group: 'baking' },
  { youtube_id: 'LMf8LXC-bzo', title: 'Banana cinnamon muffins',
    original_title: '바나나 머핀 만들기 : How to make Banana muffins -Cooking tree 쿠킹트리',
    description: 'Banana and cinnamon in a small batch of homemade muffins by Cooking tree.',
    channel: 'Cooking tree 쿠킹트리', category: '디저트',
    keywords: '바나나 시나몬 계피 머핀 홈베이킹 muffins baking banana', group: 'baking' }
];

export const YOUTUBE_RECIPES = videos.map((video, index) => ({
  ...video, id: `youtube-${video.youtube_id}`, author_id: 'recipe-story-curation',
  source_url: `https://www.youtube.com/watch?v=${video.youtube_id}`,
  image_url: `https://i.ytimg.com/vi/${video.youtube_id}/maxresdefault.jpg`, image_fit: 'contain',
  video_url: null, profiles: { display_name: video.channel },
  cook_minutes: null, servings: null, difficulty: '',
  // A collection date, not an invented upload date. New community posts sort first.
  created_at: `2026-12-13T15:00:0${3 - index}Z`,
  recipe_ingredients: [], recipe_steps: []
}));

export const isYouTubeRecipe = recipe => YOUTUBE_RECIPES.some(item => item.id === recipe?.id && item.youtube_id === recipe?.youtube_id);
export const mergeYouTubeRecipes = recipes => [...recipes.filter(recipe => !YOUTUBE_RECIPES.some(item => item.id === recipe.id)), ...YOUTUBE_RECIPES];
