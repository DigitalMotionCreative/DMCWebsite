const assistant=document.getElementById('assistant');
const chatBody=document.getElementById('chatBody');
const chatInput=document.getElementById('chatInput');
const chatForm=document.getElementById('chatForm');
const chatLauncher=document.getElementById('chatLauncher');
function addMessage(text,who){const el=document.createElement('div');el.className=`message ${who}-message`;el.textContent=text;chatBody.appendChild(el);chatBody.scrollTop=chatBody.scrollHeight;}
function replyTo(message){const q=message.toLowerCase();if(/hello|hi|hey|good morning|good evening/.test(q))return 'Hello! 👋 Welcome to DMC. What would you like to explore today?';if(/project|working on|creation/.test(q))return 'DMC is developing creative technology projects, including DMC Smart AI, DMC 3D Studio, robot concepts, digital artwork and more. Which one interests you?';if(/smart ai|artificial intelligence|\bai\b/.test(q))return 'DMC Smart AI is our intelligent assistant project. We are working toward a helpful desktop AI experience. Official release information will appear in the Downloads section.';if(/3d|studio|model|animation/.test(q))return 'DMC 3D Studio is our 3D creation project for importing, editing and creating 3D content. We will share progress and releases here.';if(/download|release|exe|windows/.test(q))return 'DMC downloads are being prepared. This demo does not host installers yet. Check this section for official releases when they are ready.';if(/contact|email|reach/.test(q))return 'You can contact the DMC team using the Contact link at the bottom of this page. The contact address can be updated before launch.';if(/who are you|your name|assistant/.test(q))return "I'm the DMC website assistant. I'm a starter demo bot, ready to answer basic questions about Digital Motion Creative.";return 'Thanks for your question! I am currently a starter DMC chat demo, so I know the basics about our projects. Later, we can connect me to DMC Smart AI for more capable answers.';}
function send(text){const value=(text||chatInput.value).trim();if(!value)return;addMessage(value,'user');chatInput.value='';setTimeout(()=>addMessage(replyTo(value),'bot'),350);}
chatForm.addEventListener('submit',e=>{e.preventDefault();send();});
document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.question)));
document.getElementById('chatNow').addEventListener('click',()=>{assistant.classList.remove('hidden','minimized');chatInput.focus();});
document.getElementById('minChat').addEventListener('click',()=>assistant.classList.toggle('minimized'));
document.getElementById('closeChat').addEventListener('click',()=>{assistant.classList.add('hidden');chatLauncher.style.display='block';});
chatLauncher.addEventListener('click',()=>{assistant.classList.remove('hidden','minimized');chatLauncher.style.display='none';});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();


// DMC BOT UPDATES NAVIGATION
const botPage = document.getElementById('botUpdatesPage');
const botDirectory = document.getElementById('botDirectory');
const botDetails = document.getElementById('botDetails');
const botDetailContent = document.getElementById('botDetailContent');
const homeMain = document.querySelector('body > main');

const botData = [
  {
    name:'Casual Updates',
    icon:'01',
    description:'A relaxed space for keeping up with everything happening at DMC. Discover everyday progress, small improvements, project activities, development stories and behind-the-scenes moments. No complicated announcements — just simple updates to help you stay connected with DMC.',
    example:'Everyday project progress, development stories, small improvements and general DMC news.'
  },
  {
    name:'Funny Updates',
    icon:'02',
    description:'Not everything has to be serious! This is where DMC gets playful. Expect funny moments, jokes, creative humour, unexpected surprises and entertaining messages. It is all about enjoying the lighter side of technology and creativity.',
    example:'Funny moments, jokes, playful announcements and entertaining DMC content.'
  },
  {
    name:'New Mode Updates',
    icon:'03',
    description:'Something new is happening at DMC! This category introduces new modes, features, tools and experiences. Find out what has changed, how new features work and what exciting possibilities they bring to DMC projects.',
    example:'New modes, feature introductions, demonstrations and explanations of new experiences.'
  },
  {
    name:'Mysterious Updates',
    icon:'04',
    description:'Some surprises are better revealed gradually. This category brings you mysterious announcements, secret hints, project teasers and sneak peeks of things being developed behind the scenes. Follow the clues and discover what is coming next.',
    example:'Mysterious hints, early previews, project teasers and upcoming surprises.'
  },
  {
    name:'Premium Updates',
    icon:'05',
    description:'Explore special DMC features, advanced capabilities, selected releases and important improvements designed to make the experience even better. This category highlights the extra details and developments that make DMC projects stand out.',
    example:'Advanced features, special releases, selected improvements and detailed feature announcements.'
  },
  {
    name:'Major Updates',
    icon:'06',
    description:'When something important happens at DMC, this is where you find out. Discover major upgrades, significant project changes, new releases and important announcements, with clear explanations of what has changed and why it matters.',
    example:'Major upgrades, important announcements, significant changes and new project releases.'
  },
  {
    name:'Luxury Updates',
    icon:'07',
    description:'Discover the refined and stylish side of DMC. This category showcases elegant designs, sophisticated digital experiences, premium-looking presentations and carefully polished creative projects. It is about combining technology, creativity and visual excellence.',
    example:'Elegant designs, sophisticated presentations, refined interfaces and showcase experiences.'
  }
];

function showBotUpdates() {
  homeMain.hidden = true;
  botPage.hidden = false;
  botDirectory.hidden = false;
  botDetails.hidden = true;
  window.scrollTo(0,0);
}

function showBotHome() {
  botPage.hidden = true;
  homeMain.hidden = false;
  window.scrollTo(0,0);
}

document.getElementById('openBotUpdates').addEventListener('click', e => {
  e.preventDefault();
  showBotUpdates();
});

document.getElementById('botsHome').addEventListener('click', showBotHome);

document.getElementById('botsDirectory').addEventListener('click', () => {
  botDetails.hidden = true;
  botDirectory.hidden = false;
  window.scrollTo(0,0);
});

document.querySelectorAll('.update-bot').forEach(button => {
  button.addEventListener('click', () => {
    const bot = botData[Number(button.dataset.bot)];
    if (!bot) return;
    botDirectory.hidden = true;
    botDetails.hidden = false;
    botDetailContent.innerHTML = `
      <article class="bot-detail-card">
        <div class="bot-detail-art">${bot.icon}</div>
        <h2>${bot.name}</h2>
        <p>${bot.description}</p>
        <div class="bot-announcements">
          <h3>Latest ${bot.name}</h3>
          <p>${bot.example}</p>
          <p>Official announcements will appear here when published.</p>
        </div>
      </article>`;
    window.scrollTo(0,0);
  });
});


// ==========================================
// DMC SCREENSHOT VIEWER WITH ZOOM
// ==========================================
(function () {
  const pictures = Array.from(document.querySelectorAll('.screenshot-art img'));
  if (!pictures.length) return;

  const viewer = document.createElement('div');
  viewer.id = 'dmcImageViewer';
  viewer.className = 'dmc-image-viewer';
  viewer.hidden = true;
  viewer.innerHTML = `
    <div class="dmc-viewer-toolbar">
      <button type="button" id="dmcPrevImage" aria-label="Previous image">‹</button>
      <span id="dmcImageCount"></span>
      <button type="button" id="dmcNextImage" aria-label="Next image">›</button>
      <span class="dmc-viewer-spacer"></span>
      <button type="button" id="dmcZoomOut" aria-label="Zoom out">−</button>
      <button type="button" id="dmcZoomReset">Reset</button>
      <button type="button" id="dmcZoomIn" aria-label="Zoom in">+</button>
      <button type="button" id="dmcCloseViewer" aria-label="Close viewer">×</button>
    </div>
    <div class="dmc-viewer-stage">
      <img id="dmcViewerImage" alt="">
    </div>
    <div class="dmc-viewer-hint">Use + and − to zoom • Scroll to zoom • Esc to close</div>
  `;
  document.body.appendChild(viewer);

  const image = viewer.querySelector('#dmcViewerImage');
  const count = viewer.querySelector('#dmcImageCount');
  let current = 0;
  let zoom = 1;

  function applyZoom() {
    image.style.transform = `scale(${zoom})`;
  }

  function showImage(index) {
    current = (index + pictures.length) % pictures.length;
    image.src = pictures[current].src;
    image.alt = pictures[current].alt;
    count.textContent = `${current + 1} / ${pictures.length}`;
    zoom = 1;
    applyZoom();
  }

  function closeViewer() {
    viewer.hidden = true;
    document.body.classList.remove('dmc-viewer-open');
  }

  pictures.forEach((pic, index) => {
    pic.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      showImage(index);
      viewer.hidden = false;
      document.body.classList.add('dmc-viewer-open');
    });
  });

  viewer.querySelector('#dmcZoomIn').addEventListener('click', () => {
    zoom = Math.min(zoom + 0.25, 4);
    applyZoom();
  });

  viewer.querySelector('#dmcZoomOut').addEventListener('click', () => {
    zoom = Math.max(zoom - 0.25, 0.5);
    applyZoom();
  });

  viewer.querySelector('#dmcZoomReset').addEventListener('click', () => {
    zoom = 1;
    applyZoom();
  });

  viewer.querySelector('#dmcPrevImage').addEventListener('click', () => showImage(current - 1));
  viewer.querySelector('#dmcNextImage').addEventListener('click', () => showImage(current + 1));
  viewer.querySelector('#dmcCloseViewer').addEventListener('click', closeViewer);

  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.classList.contains('dmc-viewer-stage')) {
      closeViewer();
    }
  });

  viewer.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(0.5, Math.min(4, zoom + (event.deltaY < 0 ? 0.15 : -0.15)));
    applyZoom();
  }, { passive: false });

  document.addEventListener('keydown', event => {
    if (viewer.hidden) return;
    if (event.key === 'Escape') closeViewer();
    if (event.key === '+' || event.key === '=') {
      zoom = Math.min(zoom + 0.25, 4);
      applyZoom();
    }
    if (event.key === '-') {
      zoom = Math.max(zoom - 0.25, 0.5);
      applyZoom();
    }
    if (event.key === 'ArrowRight') showImage(current + 1);
    if (event.key === 'ArrowLeft') showImage(current - 1);
  });
})();


// ==========================================
// EXPANDED DMC WEBSITE KNOWLEDGE
// ==========================================

function replyTo(message) {
  const q = message.toLowerCase().trim();

  const answers = [
    {
      test: /\b(who are you|what are you|your name)\b/,
      answer: "I'm the DMC website assistant, representing Digital Motion Creative. I help visitors discover our projects, software, creative work and announcements."
    },
    {
      test: /\b(what does dmc stand for|what is dmc|about dmc|digital motion creative)\b/,
      answer: "DMC stands for Digital Motion Creative. We are building a creative technology brand focused on software, artificial intelligence, 3D creation, digital artwork and innovative digital experiences. Our vision is Dream. Create. Innovate."
    },
    {
      test: /\b(dmc vision|vision of dmc|dmc mission|goal of dmc|dmc goals)\b/,
      answer: "Our vision is to explore ideas and turn them into useful and creative digital experiences. DMC brings together technology, software development, artificial intelligence, 3D design and visual creativity."
    },
    {
      test: /\b(smart ai|dmc ai|artificial intelligence)\b/,
      answer: "DMC Smart AI is our desktop AI assistant project. Its development goals include offline-first operation, natural conversation, memory, voice interaction and assistance with questions and technical tasks. We are continuing to improve it."
    },
    {
      test: /\b(3d studio|3d model|3d software|3d creation|modelling|modeling|rigging|animation)\b/,
      answer: "DMC 3D Studio Advanced is our 3D creation project. We are developing tools for importing models, modelling, editing, animation and rigging. Supported import formats include FBX, OBJ, GLB, GLTF, STL, DAE and BAM. Our goal is a capable and beginner-friendly 3D workspace."
    },
    {
      test: /\b(wallpaper studio|wallpaper|wallpapers|background design)\b/,
      answer: "DMC Wallpaper Studio is our digital wallpaper creation project. It focuses on designing, creating and showcasing wallpapers and visual artwork. It is part of our growing DMC creative software family."
    },
    {
      test: /\b(robot|robots|dmc bot|dmc bots|robot concepts)\b/,
      answer: "Robots are part of DMC's creative identity. We explore DMC robot characters, visual concepts, digital designs and ways to bring our robot family into the wider DMC experience."
    },
    {
      test: /\b(digital art|artwork|creative design|visual design|graphics)\b/,
      answer: "Digital artwork and visual design are important parts of DMC. Our creative work includes robot concepts, wallpapers, software visuals, futuristic designs and other digital creations."
    },
    {
      test: /\b(casual updates)\b/,
      answer: "Casual Updates covers everyday DMC news, development progress, small announcements and behind-the-scenes information."
    },
    {
      test: /\b(funny updates)\b/,
      answer: "Funny Updates is the playful side of DMC, featuring jokes, silly moments and entertaining announcements."
    },
    {
      test: /\b(new mode updates|new modes)\b/,
      answer: "New Mode Updates introduces new modes, features and different ways to experience DMC projects."
    },
    {
      test: /\b(mysterious updates)\b/,
      answer: "Mysterious Updates is for secret teasers, cryptic hints, previews and upcoming surprises from DMC."
    },
    {
      test: /\b(premium updates)\b/,
      answer: "Premium Updates highlights special features, selected announcements and premium project developments."
    },
    {
      test: /\b(major updates)\b/,
      answer: "Major Updates is reserved for significant DMC announcements, large upgrades and important project releases."
    },
    {
      test: /\b(luxury updates)\b/,
      answer: "Luxury Updates presents the elegant side of DMC, including refined designs, polished interfaces and special digital experiences."
    },
    {
      test: /\b(bot updates|seven bots|seven update bots|update bots)\b/,
      answer: "DMC Bot Updates is our seven-character announcement system. Its characters represent Casual, Funny, New Mode, Mysterious, Premium, Major and Luxury Updates. They present different kinds of news; they are not seven separate chatbots."
    },
    {
      test: /\b(all projects|every project|list.*projects|projects.*dmc|what is dmc making|what are you building|what else.*dmc)\b/,
      answer: "DMC's project family includes DMC Smart AI, DMC 3D Studio Advanced, DMC Wallpaper Studio and DMC Bot Updates. We also explore robot concepts, digital artwork and other creative technology ideas."
    },
    {
      test: /\b(website|official site|this site)\b/,
      answer: "This is the DMC website, where visitors can explore our projects, view creative work, learn about development and follow DMC announcements."
    },
    {
      test: /\b(future projects|upcoming projects|future of dmc|what is next)\b/,
      answer: "DMC is continuing to explore new software, creative tools, robot concepts and digital experiences. New projects and confirmed announcements will be shared on the official website as they develop."
    },
    {
      test: /\b(development|work in progress|still developing|under development|progress)\b/,
      answer: "DMC is a growing creative technology project. Some tools and features are still being developed, tested and improved. We will share confirmed progress and release information through our website."
    },
    {
      test: /\b(download|downloads|release|installer|exe|windows)\b/,
      answer: "DMC software releases will be announced in the Downloads section when official versions are ready. Please check the website for confirmed release information."
    },
    {
      test: /\b(contact|email|reach|message dmc)\b/,
      answer: "You can reach DMC through the Contact section of this website. The email currently displayed there is hello@digitalmotioncreative.com."
    },
    {
      test: /\b(game|gaming|games|gamer|playstation|xbox|minecraft|roblox|fortnite)\b/,
      answer: "My current website version mainly knows about DMC and its projects. I am not yet connected to a full AI model or live gaming information source, so I may not know the latest game details."
    },
    {
      test: /\b(hello|hi|hey|good morning|good afternoon|good evening)\b/,
      answer: "Hello! Welcome to Digital Motion Creative. What would you like to discover about DMC today? 👋"
    },
    {
      test: /\b(thank you|thanks)\b/,
      answer: "You're welcome! Thanks for exploring Digital Motion Creative. Dream. Create. Innovate. 💙"
    }
  ];

  for (const item of answers) {
    if (item.test.test(q)) return item.answer;
  }

  return "I can help explain DMC, our software, creative projects, robot concepts and update categories. I am still learning the wider DMC project family, so I may not have an answer to every question yet.";
}

