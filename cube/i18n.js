// 언어: 영어가 기본, 한국어 선택. 문구는 쓰는 자리에 _('한국어', 'English')로 나란히 적는다(한쪽만 빠지지 않게)
let lang = 'en';
export const _ = (ko, en) => lang === 'ko' ? ko : en, setLang = l => { lang = l === 'ko' ? 'ko' : 'en'; document.documentElement.lang = lang; };
export const NAME = { // 모형의 영어 이름. 한국어 이름은 models.js의 LIST
  strawberry: 'Sweet Strawberry', watermelon: 'Watermelon Slice', icecream: 'Two-Scoop Ice Cream', donut: 'Sprinkle Donut', cat: 'Jingle Cat', cupcake: 'Cherry Cupcake', rabbit: 'Carrot Bunny', sushi: 'Salmon Sushi', bee: 'Buzzy Bee', bear: 'Honey Bear',
  cup: 'Heart Latte', pig: 'Royal Piggy', ladybug: 'Leafy Ladybug', rocket: 'Little Rocket', dog: 'Blue Cap Puppy', cactus: 'Smiley Cactus', fish: 'Stripy Fish', burger: 'Big Burger', panda: 'Bamboo Panda', frog: 'Pond Frog',
  cake: 'Birthday Cake', fox: 'Fluffy-Tail Fox', turtle: 'Flower Turtle', owl: 'Night Owl', mushroom: 'Mushroom House', octopus: 'Top Hat Octopus', penguin: 'Winter Penguin', robot: 'Tin Robot', whale: 'Whale and Chick', castle: 'Hilltop Castle',
  apple: 'Crunchy Apple', chick: 'Newborn Chick', car: 'Surf Trip Car', tiger: 'Jingle Tiger', pineapple: 'Smiley Pineapple', snowman: 'Scarf Snowman', gift: 'Surprise Gift', koala: 'Treetop Koala', sailboat: 'Sailboat', lion: 'Fluffy Lion',
  avocado: 'Soft Avocado', cow: 'Spotty Cow', ufo: 'Waving Alien', monkey: 'Banana Monkey', train: 'Choo-Choo Train', crab: 'Snappy Crab', teapot: 'Flower Teapot', elephant: 'Circus Elephant', tree: 'Sparkly Tree', dino: 'Long-Neck Dino',
  sunflower: 'Sunny Sunflower', sheep: 'Fluffy Sheep', clock: 'Alarm Clock', balloon: 'Hot Air Balloon', unicorn: 'Rainbow Unicorn', snail: 'Sleepy Snail', chest: 'Treasure Chest', lighthouse: 'Seaside Lighthouse', submarine: 'Yellow Submarine', dragon: 'Baby Dragon',
  pumpkin: 'Wizard Pumpkin', hedgehog: 'Apple Hedgehog', helicopter: 'Red Helicopter', parrot: 'Rainbow Parrot', triceratops: 'Baby Triceratops', cheese: 'Cheese and Mouse', excavator: 'Busy Digger', squirrel: 'Acorn Squirrel', camera: 'Snappy Camera', pirateship: 'Pirate Ship',
  popcorn: 'Happy Popcorn', deer: 'Flower Deer', firetruck: 'Fire Truck', flamingo: 'Pond Flamingo', carousel: 'Merry-Go-Round', jellyfish: 'Floaty Jellyfish', crocodile: 'Snappy Crocodile', raccoon: 'Cookie Raccoon', windmill: 'Flower Windmill', moonrabbit: 'Moon Bunny',
};
// 화면에 늘 있는 글: [선택자, 속성(빈칸이면 글자), 한국어, 영어]
const PAGE = [['#gl', 'aria-label', '큐브 모형. 끌어서 돌려 볼 수 있어요.', 'Cube model. Drag to spin it.'], ['#boast', 'aria-label', '완성작 자랑하기', 'Share this cube'], ['#gear', 'aria-label', '환경설정', 'Settings'], ['#home>p', '', '동물 친구들과 한 겹씩 키워요', 'Build it up with animal friends'], ['#prev', 'aria-label', '이전 판', 'Previous level'], ['#next', 'aria-label', '다음 판', 'Next level'],
  ['#back', 'aria-label', '처음 화면으로', 'Back to home'], ['#retry', 'aria-label', '처음부터 다시', 'Restart level'], ['#menu', 'aria-label', '잠깐 멈춤과 설정', 'Pause and settings'], ['#slots', 'aria-label', '대기칸', 'Waiting slots'], ['#unshelf', 'aria-label', '처음 화면으로', 'Back to home'], ['#shelf h2', '', '진열장', 'Collection'], ['#tail', '', '판을 깨면 새로운 칸이 계속 열려요', 'Clear levels to open more spots'], ['#last', '', '마무리!', 'Finish!']];
export const dress = () => { for (const [q, a, ko, en] of PAGE) { const e = document.querySelector(q); if (a) e.setAttribute(a, _(ko, en)); else e.textContent = _(ko, en); } };
