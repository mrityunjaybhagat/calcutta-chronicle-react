const image = name => '/images/' + name + '.webp';
const categoryRows = [
 ["Calcutta’s Edifice","calcuttas-edifice",["The story behind a city landmark","A walk through heritage Calcutta","Architecture along the old streets","The quiet courtyards of North Calcutta","Homes with a history","Windows into another era","The city’s grand facades","Along the colonnades","A legacy in brick and stone","Looking up in the old city","The life of a heritage building","A tale of two neighbourhoods"]],
 ["Changing Face","changing-face",["A riverside in transition","The city through changing seasons","The changing skyline","A new chapter for the old neighbourhood","Finding the familiar in a changing city","The everyday rhythm of Calcutta","New spaces, old memories","A city between past and present","A changing waterfront","Calcutta in motion"]],
 ["Cityscape","cityscape",["The lanes of Burrabazar","The city at first light","A morning at the Maidan","Yellow taxis and everyday journeys","Along the Hooghly","The streets of North Kolkata","Afternoons on College Street","A walk through Dalhousie Square","The city after the rain","Kolkata’s winter mornings","The rhythm of the tram tracks","The city from Howrah Bridge"]],
 ["Connoisseurs Choice","connoisseurs-choice",["Ramakrishna Museum Trail of Heritage","A Passion For Sandesh","Smoking Out ‘fag’ cards","Popular Goddesses","The ‘JAANS’ of Calcutta","Signs of History","The Owl Saga","A Record of Store","A Medley of Memories"]],
 ["Culture","culture",["Kumortuli","Celebrate Durga Puja in the city","The art of making idols","Music in the drawing room","Theatre and the city","A season of festivals","Stories told in colours","The world of Bengali books","Celebrating the creative city","The melodies of Calcutta","Art across generations","Culture in the neighbourhood"]],
 ["Do You Know","do-you-know",["Curious details hidden in plain sight","A little-known chapter of the city"]],
 ["Food Pump","food-pump",["A taste of Kolkata biryani","The sweet shops of North Calcutta","A cup of cha","A journey through the city’s street food","The comforting taste of home","The art of making sandesh","A festive kitchen","The old cafés of Calcutta","The city through its flavours","A morning at the food market"]],
 ["Let’s Explore Calcutta","lets-explore-calcutta",["A weekend among the heritage streets","A stroll around the lake","Exploring the Maidan"]],
 ["Market Buzz","market-buzz",["Burrabazar: the bustling lanes","A morning in the flower market","The booksellers of College Street","Shopping in New Market","The rhythm of the bazaar","The people behind the stalls","A market that remembers","The city’s festive markets","An evening in the market lanes","Handmade treasures"]],
 ["Metamorphosis","metamorphosis",["The city in changing light","A space reborn","Old buildings, new perspectives"]],
 ["Museum","museum",["Inside the museum","Objects that tell stories","A journey through the galleries","A quiet afternoon with history","The art of collecting","Memory preserved"]],
 ["Neighbourhood","neighbourhood",["Adda in the neighbourhood","Life along the old lanes","The corner tea shop","A walk in the para","The people next door","Beyond the main road","A neighbourhood at dawn","The city around us","The little joys of the para","Our shared streets"]],
 ["Nostalgia","nostalgia",["Remembering the old Calcutta","Letters from another time","A city we once knew","The tram and its memories","Old photographs, new stories","Growing up in Calcutta","Sunday afternoons","Memories of the cinema hall","A walk down memory lane","In the pages of a family album"]],
 ["Past Perfect","past-perfect",["Postcards from the past","An old photograph","Stories from a bygone era","The city in the archive","A glimpse of another time"]],
 ["Potpourri","potpourri",["A collection of city curiosities","Everyday objects, extraordinary stories","In the company of books","A glimpse into the archives","Stories worth keeping","The joy of discovery","City notes","A little bit of Calcutta","Moments between journeys","The collected city"]],
 ["Reminiscence","reminiscence",["A memory under the banyan tree","Remembering the neighbourhood"]],
 ["Roadscape","roadscape",["The stories our streets tell","A road through old Calcutta"]],
 ["Special Feature","special-feature",["Celebrating the city’s creative spirit","A conversation with a collector","The people who preserve the past","A feature on heritage","Stories across generations","Many voices, one city"]],
 ["Spotlight","spotlight",["The enduring charm of the tram","A spotlight on city artisans","The makers and their stories","A remarkable collection","People who make Calcutta","In conversation","A different view of the city","A local institution","The creative community","City voices"]],
 ["Stage Craft","stage-craft",["In the wings of the theatre","The world behind the stage","Lighting up the stage","A conversation about theatre","The making of a performance","Stories told on stage","Between rehearsals","The voices of the theatre","The city and its stages","A night at the theatre"]],
 ["When Kolkata Was Calcutta","when-kolkata-was-calcutta",["A ride into the past","The Calcutta we remember","A city in black and white"]]
];
const connoisseurImages = ['ramakrishna-museum','passion-for-sandesh','smoking-out-fag-cards','popular-goddesses','jaans-of-calcutta','signs-of-history','owl-saga','record-of-store','medley-of-memories'];
const photoPools={
 'calcuttas-edifice':['category-calcuttas-edifice','category-cityscape','category-roadscape','category-metamorphosis','category-culture','category-market-buzz'],
 'changing-face':['category-changing-face','hero','category-cityscape','category-roadscape','category-spotlight','category-neighbourhood'],
 'cityscape':['category-market-buzz','hero','category-lets-explore-calcutta','category-cityscape','category-changing-face','category-calcuttas-edifice','category-market-buzz','category-roadscape','category-remembrance','hero','category-spotlight','category-changing-face'],
 'culture':['category-neighbourhood','article-popular-goddesses','category-remembrance','category-stage-craft','category-special-feature','category-culture','article-passion-for-sandesh','category-market-buzz'],
 'market-buzz':['category-market-buzz','category-food-pump','category-neighbourhood','category-roadscape','article-signs-of-history','article-record-of-store'],
 'nostalgia':['category-nostalgia','category-past-perfect','category-potpourri','category-spotlight','category-when-kolkata-was-calcutta','category-roadscape'],
 'neighbourhood':['category-neighbourhood','category-reminiscence','category-roadscape','category-market-buzz','category-calcuttas-edifice'],
 'special-feature':['category-special-feature','article-owl-saga','article-record-of-store','category-culture','article-passion-for-sandesh','category-neighbourhood'],
 'spotlight':['category-spotlight','category-museum','article-owl-saga','article-record-of-store','category-neighbourhood'],
 'potpourri':['category-potpourri','article-owl-saga','article-passion-for-sandesh','category-past-perfect','article-signs-of-history','category-remembrance'],
 'museum':['category-museum','article-ramakrishna-museum','article-owl-saga','category-metamorphosis'],
 'past-perfect':['category-past-perfect','category-nostalgia','category-potpourri','category-when-kolkata-was-calcutta'],
};
const storyPhoto=(category,i)=>{const alternatives=photoPools[category]; const name=alternatives?alternatives[i%alternatives.length]:'category-'+category;return image(name==='category-remembrance'?'category-reminiscence':name)};
const slugify = str => str.toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const categories = categoryRows.map(([name,slug,titles]) => ({name,slug,image:image('category-'+slug),count:titles.length}));
export const stories = categoryRows.flatMap(([category,categorySlug,titles])=>titles.map((title,i)=>({
 id: categorySlug+'-'+(i+1),
 slug: categorySlug+'/'+slugify(title),
 title,category,categorySlug,
 image: categorySlug==='connoisseurs-choice' ? image('article-'+connoisseurImages[i]) : storyPhoto(categorySlug,i),
 excerpt: categorySlug==='connoisseurs-choice' && i===1 ? 'Exploring the remarkable illustrations and enduring appeal of Sandesh, the beloved Bengali children’s magazine.' : 'Explore the small details, cultural heritage and shared memories that give the city its unmistakable character.',
 author: 'Calcutta Chronicle Editorial',
 date: 'Editorial archive',
 sample:true
})));
export const recentStories = [
 stories.find(s=>s.title==='The lanes of Burrabazar'),
 stories.find(s=>s.title==='Kumortuli'),
 stories.find(s=>s.title==='Celebrate Durga Puja in the city')
];
export const issues = Array.from({length:12},(_,i)=>{
 const date = new Date(2026,11-i,1);
 const month = date.toLocaleDateString('en-GB',{month:'long'});
 return {id:'issue-'+i,title:month+' Issue '+date.getFullYear(),month,year:date.getFullYear(),cover:i<4?image('issue-'+i):null,background:categories[(i+3)%categories.length].image,theme:['Calcutta Winters','Fountain Pens','The Iconic Tram','Durga Puja','City in the Rain','The Heritage Edition','The Old Neighbourhood','Stories of the River','The Creative City','A Taste of Calcutta','The City We Remember','Discover Calcutta'][i]};
});
export const contact = {
 email:'contact@calcuttachronicle.co.in',phone:'+91-9831048220',phoneHref:'+919831048220',
 address:'19B, Allenby Road, Kolkata 700020, West Bengal, India',
 mapLink:'https://www.google.com/maps/search/?api=1&query=19B%20Allenby%20Road%20Kolkata%20700020%20India',
 mapEmbed:'https://maps.google.com/maps?q=19B%20Allenby%20Road%20Kolkata%20700020%20India&z=15&output=embed'
};
