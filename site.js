"use strict";

const apps = {about:"About Me", journey:"My Journey", products:"Product Design", portfolio:"Portfolio", motto:"My Motto"};
const channels = {film:"Film", visual:"Visual", writing:"Writing"};
const attachmentLabels = {film:"影片", visual:"海报", writing:"稿件"};
const categories = {
  film:{documentary:"纪录片", promo:"宣传片", short:"微电影", other:"其他影像"},
  visual:{poster:"海报"},
  writing:{press:"新闻稿"}
};
const photos = [
  ["life-1.jpg","王薇的户外生活照"], ["life-2.jpg","王薇在花树下手持摄影机"],
  ["life-skate.jpg","滑板日常"]
];
const works = [
  {id:"chong-xia-xing", channel:"film", type:"documentary", title:"《虫侠行》", cover:"insect.jpg", media:"insect.mp4", summary:"用「昆虫武林」讲述昆虫的保护色和警戒色。", meta:"科普纪录片 · 18 分 47 秒 · 当前播放版", body:"在中国科学院西双版纳热带植物园的编导实践中，我参与把昆虫研究转化成面向大众的科普纪录片。我用 AIGC 辅助构思脚本，在一周的实地拍摄中主导保护色和警戒色相关核心镜头的采集，随后独立完成成片剪辑和中英双语字幕。", result:"影片入围第 31 届北京大学生国际电影节纪录片单元。", related:"chong-xia-xing-press"},
  {id:"skate-2025", channel:"film", type:"promo", title:"滑板社宣传片", cover:"skate.jpg", media:"skate.mp4", summary:"柏油路滑板公社的校园影像。", body:"作为社团第一负责人，我独立运营社团官方账号半年，参与活动策划与执行，并完成宣传片和日常内容的策划、拍摄、剪辑与发布。"},
  {id:"princess-antidote", channel:"film", type:"short", title:"《公主的解药》", cover:"antidote.jpg", media:"antidote.mp4", summary:"短片作品。", body:"点击封面观看短片。"},
  {id:"grow-and-play", channel:"film", type:"other", title:"《长大而已 快乐继续》", cover:"grow.jpg", media:"grow.mp4", summary:"影像作品。", body:"点击封面观看完整作品。"},
  {id:"belt-and-road", channel:"film", type:"other", title:"一带一路学科", cover:"belt.jpg", media:"belt.mp4", summary:"影像作品。", body:"点击封面观看完整作品。"},
  {id:"feed-video", channel:"film", type:"other", title:"信息流短视频", cover:"feed.jpg", media:"feed.mp4", summary:"短视频作品。", body:"点击封面观看完整作品。"},
  ...Array.from({length:11},(_,i)=>({id:"poster-"+(i+1),channel:"visual",type:"poster",title:"海报作品 "+String(i+1).padStart(2,"0"),cover:"poster-"+(i+1)+".jpg",summary:"",body:"点击图稿查看大图。"})),
  {id:"chong-xia-xing-press", channel:"writing", type:"press", title:"高校暑期联合实习 师生探秘热带生物多样性", summary:"中新网云南 · 2025.07.29 · 王薇参与署名", body:"报道记录多所高校师生在中国科学院西双版纳热带植物园及巴卡小寨开展的暑期联合实习，关注热带植物、昆虫调查和鸟类观察等现场学习活动。", url:"https://www.yn.chinanews.com.cn/news/2025/0729/80495.html", related:"chong-xia-xing"}
];
const productCases = [
  {
    id:"app-project",
    title:"表达盲盒",
    kind:"App",
    summary:"一款从自己的练习需求出发做的中英文表达工具。每天随机抽题，通过回答、对话和反馈练习语言表达、沟通与想象力。",
    context:{text:[
      "我想让表达训练成为日常练习，于是设计了表达盲盒。整个产品设计由我独立完成，前期资料和数据也由我自己收集。",
      "应用设有中文和英文两种练习入口。两种语言沿用同一套练习方式，用户可以先选语言，再进入当天的题目。"
    ]},
    problem:{text:[
      "项目源于我自己的三个练习需求：临时想到一个值得聊的话题、把想法组织成别人能听懂的话，以及说完后知道下一次能改哪里。",
      "只给一道题，可以帮助开口。要练习思路和沟通，还需要有继续对话的机会，以及能联系到自己刚才表现的反馈。"
    ]},
    design:{text:[
      "练习首页把当日问题和「开始表达」放在同一张卡片上，方便打开就练。想换题时可以抽取随机话题，也能从日常思考、脑洞创意、职场表达和英语练习中选择。",
      "练习详情把原题、自己的回答和反馈放在同一页。「亮点与表扬」结合回答举例，「换个角度想想」用追问引导用户换一个角度，「明天试试这个」给下一次练习留出方向。图里的例子从一个日常超能力聊起，反馈进一步追问这种选择在不同噪音场景中会怎样变化。"
    ],screenshots:[
      {file:"products/expression-home.jpg",caption:"练习首页 · 当日题目、随机话题与分类入口"},
      {file:"products/expression-feedback.jpg",caption:"练习详情 · 对照原回答阅读亮点与追问"}
    ]},
    iteration:{text:[
      "反馈已经有可继续思考的问题。下一步可以从长段反馈里提炼一条最值得先试的建议，标出它对应的原句，并提供「按这个建议重答」的入口。",
      "另一个可验证的方向是题目的难度与重复度。根据反复使用时的体验，检查中英文题目是否有足够变化，用户遇到不熟悉的主题时是否仍有话可说。"
    ]},
    outcome:{text:[
      "表达库保留练习题、回答片段和字数等信息，方便回到某次练习。成长页汇总连续天数、累计次数、字数、时长和话题分布，提供切换本周与本月报告的入口。图中数字来自这次展示用的练习记录。",
      "后续可以用同题重答验证反馈有没有帮助。观察用户是否更早讲清观点，能否用具体例子支撑观点，以及能否说出自己这次改了什么。"
    ],screenshots:[
      {file:"products/expression-library.jpg",caption:"表达库 · 用题目和回答摘要找回练习"},
      {file:"products/expression-growth.jpg",caption:"我的成长 · 查看练习统计与话题分布"}
    ]}
  },
  {
    id:"mini-program",
    title:"ColorSense",
    kind:"小程序",
    summary:"为穿搭和妆容选择设计的小程序。从自然光自拍开始，提供肤质判断和妆容、发型、颜色与穿搭建议。",
    context:{text:[
      "ColorSense 面向日常做造型选择的场景，例如出门前想搭一套衣服，或想知道哪些妆容和发型适合自己。",
      "我把入口设成一次自拍，把建议覆盖到妆容、发型、颜色和穿搭，让用户可以从同一份结果里找自己当下需要的信息。"
    ]},
    problem:{text:[
      "穿搭与妆容参考很多，实际选择时，用户需要把各种示例换算成自己能尝试的配色和造型。",
      "自拍光线也是流程中的一个变量。拍摄环境不同，照片的呈现会变，因此产品先提示用户在自然光下自拍。"
    ]},
    design:{text:[
      "打开小程序后，用户在自然光下自拍。产品根据这张照片给出肤质判断，再提供适合参考的妆容、发型、颜色和穿搭建议。",
      "这个流程从一个当下可完成的动作出发。结果覆盖多个日常问题，用户可以按自己今天要化妆、整理发型还是搭衣服来挑选建议。"
    ]},
    iteration:{text:[
      "可优先优化相机页。加入正面朝向自然光的示例，遇到逆光或偏暗时给出重拍提示，帮助用户知道怎样得到更适合分析的照片。",
      "结果页可以把建议分成妆容、发型和穿搭等小节。每节先给一个能马上试的搭配，再展开备选颜色或造型，减少用户从长列表里筛选的负担。"
    ]},
    outcome:{text:[
      "目前可展示的流程是自拍、肤质判断和造型建议。",
      "后续可以请用户用不同光线拍摄，比较是否知道何时需要重拍；再观察他们看完结果后，能否选出一套自己愿意尝试的妆容或穿搭。"
    ]}
  }
];
const caseSections = [
  ["context","项目背景与我的分工","为谁做、在什么场景使用，以及我负责的部分。"],
  ["problem","用户痛点","原来的流程卡在哪里，依据来自使用观察、反馈还是个人体验。"],
  ["design","设计思路与关键流程","优先解决什么，为什么这样设计，用户怎样完成核心任务。"],
  ["iteration","优化与迭代","围绕一个具体环节，说明改了什么、为什么改，以及改完后的界面。"],
  ["outcome","验证结果与下一步","记录实际反馈、已有数据，以及接下来还要验证的问题。"]
];
const intro = document.getElementById("intro");
const desktop = document.getElementById("desktop");
const host = document.getElementById("window-host");
const idle = document.getElementById("desk-idle");
const boot = document.getElementById("boot");
const sound = document.getElementById("sound");
const loading = document.getElementById("loading-scene");
const flightCanvas = document.getElementById("loading-flight");
const skipLoading = document.getElementById("skip-loading");
const crt = document.getElementById("crt");
const modal = document.getElementById("media-dialog");
const modalBody = document.getElementById("media-body");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const launchers = [...document.querySelectorAll("[data-app]")];
let activeApp = "";
let returnFromModal = null;
let savedList = null;
let bootAnimation = null;
let soundEnabled = true;
try { soundEnabled = localStorage.getItem("vey-boot-sound") !== "off"; } catch {}

function currentRoute() {
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const [, requestedApp, id] = path.split("/");
  const params = new URLSearchParams(query);
  const product = productCases.find(item=>item.id===id);
  const legacyProductRoute = requestedApp==="portfolio" && (product || params.get("channel")==="apps");
  const app = legacyProductRoute ? "products" : requestedApp;
  const work = app === "portfolio" && id ? works.find(item=>item.id===id) : null;
  const channel = work?.channel || (Object.hasOwn(channels,params.get("channel")) ? params.get("channel") : "film");
  const type = Object.hasOwn(categories[channel],params.get("type")) ? params.get("type") : "";
  return {app, work, channel, type, product:app==="products" ? product : null};
}
function portfolioLink(channel, type="") { return "#/portfolio?channel="+channel+(type ? "&amp;type="+type : ""); }
function workLink(id) { return "#/portfolio/"+id; }
function productLink(id) { return "#/products/"+id; }
function piece(title,body,pink=false) {
  return '<section class="window'+(pink ? ' pink':'')+'" aria-labelledby="window-title"><header class="titlebar"><h1 id="window-title" tabindex="-1">'+title+'</h1><a class="close" href="#/desktop" aria-label="关闭窗口并返回桌面" style="display:grid;place-items:center;text-decoration:none">×</a></header>'+body+'</section>';
}
function about() {
  return piece("♥  About Me", `
    <div class="window-body">
      <div class="profile-hero">
        <div><p class="tag">你好，我是</p><h2>王薇</h2><p class="lead">影像创作与内容策划</p><p class="label">云南大学 · 新闻与传播硕士在读</p>
        <div class="copy"><p>我做纪录片、AIGC 影像与新闻写作。喜欢先去现场看看，把细节弄明白，再决定用镜头还是文字把故事讲出来。</p>
        <p>从植物园里用微距观察昆虫，到滑板公社拍宣传片，我喜欢记录有动作、有表情，也有生活气息的现场。</p></div></div>
        <div class="profile-photos" aria-label="王薇的两张生活照">
          <button class="print" type="button" data-photo="0" aria-label="放大户外生活照"><img src="assets/life-1.jpg" alt="王薇在户外的生活照"></button>
          <button class="print" type="button" data-photo="1" aria-label="放大花树下的生活照"><img src="assets/life-2.jpg" alt="王薇在花树下手握摄影机"></button>
        </div>
      </div>
      <section class="content-block"><h3>我会做什么</h3><div class="skills">
        <div class="skill"><strong>内容策划与统筹</strong><p>从选题、脚本到现场安排和跨角色交付。</p><a href="#/journey">查看策划与运营实践</a></div>
        <div class="skill"><strong>拍摄与后期</strong><p>微距、长焦拍摄，剪辑与中英双语字幕。</p><a href="${workLink("chong-xia-xing")}">查看《虫侠行》</a></div>
        <div class="skill"><strong>AIGC 与视觉</strong><p>让生成式工具辅助构思脚本、制作影像和活动视觉。</p><a href="${portfolioLink("visual")}">浏览海报</a></div>
        <div class="skill"><strong>新闻写作</strong><p>梳理资料，提炼导语，把专业选题讲清楚。</p><a href="${workLink("chong-xia-xing-press")}">查看新闻稿项目</a></div>
      </div></section>
      <section class="content-block"><h3>镜头外的我</h3><div class="skate-strip"><img loading="lazy" src="assets/life-skate.jpg" alt="户外滑板日常"><div><p>我喜欢滑板，也会拍下在公社一起练习和参加活动的日常。</p><a href="${workLink("skate-2025")}">看看滑板社宣传片</a></div></div></section>
    </div>`, true);
}
const journeyPhotos = {
  netease:["intern-netease.jpg","网易有道活动合影"],
  broadcast:["intern-broadcast.jpg","2025 年「一带一路」媒体合作论坛现场"],
  garden:["insect.jpg","植物园实践作品《虫侠行》封面"]
};
function journeyPhoto(key) {
  const [file,caption]=journeyPhotos[key];
  return '<figure class="journey-photo"><button type="button" data-journey-photo="'+key+'" aria-label="放大：'+caption+'"><img loading="lazy" src="assets/'+file+'" alt="'+caption+'"></button><figcaption>'+caption+'</figcaption></figure>';
}
function journey() {
  return piece("◉  My Journey", `<div class="window-body"><h2>学习与实践</h2>
    <section class="content-block"><h3>教育经历</h3><ul class="timeline">
    <li><strong>云南大学 · 新闻与传播硕士</strong><span class="date">2024.09–2027.07（预计）</span><p>获 2024–2025 学年校级专业奖学金，参与院级科研立项和校内创作实践。</p></li>
    <li><strong>昆明学院 · 工商管理本科</strong><span class="date">2019.09–2023.07</span><p>专业前 10%，获得校级专业奖学金，获评优秀毕业生。</p></li></ul></section>
    <section class="content-block"><h3>实习经历</h3><ol class="timeline">
    <li class="journey-row"><div><strong>网易 · 内容运营</strong><span class="date">2026.01–2026.03</span><p>负责 20 余个教育矩阵账号的内容生产，周均产出约 50 条文案。个人提出的 5 个选题被采纳并制作上线。整理的工作流程将单条推文信息处理时间从约 5 分钟缩短到 2 分钟。</p></div>${journeyPhoto("netease")}</li>
    <li class="journey-row"><div><strong>云南广播电视台 · 编导</strong><span class="date">2025.07–2025.09</span><p>参与「一带一路」媒体合作论坛节目策划，提出的 8 个创意方案中有 3 个获采纳并投入制作，同时负责现场管理和嘉宾调度。</p></div>${journeyPhoto("broadcast")}</li>
    <li class="journey-row"><div><strong>中国科学院西双版纳热带植物园 · 编导</strong><span class="date">2025.06–2025.07</span><p>参与《虫侠行》脚本与实地拍摄，主导保护色和警戒色核心镜头采集，独立完成成片剪辑和中英双语字幕。</p><a href="${workLink("chong-xia-xing")}">查看《虫侠行》</a></div>${journeyPhoto("garden")}</li>
    </ol></section>
    <section class="content-block"><h3>校园经历</h3><p><strong>柏油路滑板公社 · 第一负责人</strong>。申请并举办 4 次校级立项活动，运营社团账号半年，制作宣传片、活动和日常内容。</p><p>也为学院拍摄纪录片、宣传片，参与视频广告比赛及 AI 微电影、海报创作。</p></section></div>`);
}
function thumbnail(item) {
  if(!item.cover) return "";
  const isVideo = !!item.media;
  return '<button type="button" class="thumb'+(isVideo?"":" poster")+'" data-media="'+item.id+'" aria-label="'+(isVideo?'观看':'放大')+item.title+'"><img loading="lazy" src="assets/'+item.cover+'" alt="'+item.title+'封面">'+(isVideo?'<span class="play-icon" aria-hidden="true">▶</span>':'')+'</button>';
}
function originalLink(item,label="阅读原文") {
  return '<a class="button" href="'+item.url+'" target="_blank" rel="noopener noreferrer">'+label+'<span class="sr-only">（在新标签页打开）</span></a>';
}
function portfolio(route) {
  const {work, channel, type} = route;
  if(work) {
    const related=works.find(item=>item.id===work.related);
    const back=savedList && savedList.id===work.id ? savedList.url : portfolioLink(work.channel);
    return piece("Portfolio · "+work.title,`
      <div class="address"><span>Address</span><strong>vey / Portfolio / ${channels[work.channel]}</strong></div>
      <div class="window-body detail"><a href="${back}">返回作品列表</a><h2>${work.title}</h2>
      ${work.meta ? '<p class="label">'+work.meta+'</p>' : ''}
      ${thumbnail(work)}${work.summary?'<p><strong>'+work.summary+'</strong></p>':''}
      <p class="detail-body">${work.body}</p>${work.result?'<p>'+work.result+'</p>':''}
      <div class="buttons">${work.url?originalLink(work):""}${related?'<a class="button" href="'+workLink(related.id)+'">'+related.title+'</a>':''}</div></div>`);
  }
  const items=works.filter(item=>item.channel===channel&&(!type||item.type===type));
  const channelLinks=Object.entries(channels).map(([id,label])=>'<a href="'+portfolioLink(id)+'"'+(id===channel?' aria-current="page"':'')+'>'+label+'</a>').join("");
  const filterLinks=[["","全部"],...Object.entries(categories[channel])].map(([id,label])=>'<a href="'+portfolioLink(channel,id)+'"'+(id===type?' aria-current="page"':'')+'>'+label+'</a>').join("");
  const attachments=items.map(item=>'<article class="attachment">'+thumbnail(item)+'<h3>'+item.title+'</h3>'+(item.summary?'<p>'+item.summary+'</p>':'')+'<a data-detail="'+item.id+'" href="'+workLink(item.id)+'">'+(item.channel==="writing"?"查看稿件介绍":"项目详情")+'</a>'+(item.url?originalLink(item):"")+'</article>').join("");
  return piece("Portfolio · Messenger",`
    <div class="address"><span>Address</span><strong>vey / Portfolio / ${channels[channel]}</strong></div>
    <div class="messenger"><nav class="contacts" aria-label="作品频道">${channelLinks}</nav>
    <div class="thread"><div class="filters" aria-label="作品类型">${filterLinks}</div><p class="msg">王薇发送了${attachmentLabels[channel]}</p>
    <div class="attachments">${attachments}</div></div></div>
    <footer class="status"><span>${items.length} 件作品</span><span>▦ Portfolio</span></footer>`);
}
function productDesign(product) {
  if(!product){
    const cards=productCases.map(item=>`
      <article class="product-card">
        <p class="label">${item.kind}</p><h3>${item.title}</h3>
        ${item.summary ? "<p>"+item.summary+"</p>" : ""}
        <a class="button" href="${productLink(item.id)}">查看设计案例</a>
      </article>`).join("");
    return piece("Product Design",`<div class="window-body">
      <h2>产品设计</h2><div class="product-grid">${cards}</div>
    </div>`);
  }
  const sections=caseSections.map(([key,title,prompt])=>{
    const section=product[key];
    const paragraphs=section?.text ? section.text.map(text=>"<p>"+text+"</p>").join("") : '<p class="label">'+prompt+'</p>';
    const screenshots=(section?.screenshots||[]).map(({file,caption},index)=>`
      <figure class="product-shot"><button type="button" data-product-shot="${key}:${index}" aria-label="放大截图"><img src="assets/${file}" alt="${caption}" loading="lazy"></button>
      <figcaption>${caption}</figcaption></figure>`).join("");
    return `<section class="content-block"><h3>${title}</h3>
      ${paragraphs}
      ${screenshots ? '<div class="product-grid">'+screenshots+'</div>' : ""}
    </section>`;
  }).join("");
  const entry=product.url ? originalLink(product,product.linkLabel||"打开体验链接") : "";
  const qr=product.qr ? '<button class="button" type="button" data-qr>查看体验码</button>' : "";
  return piece("Product Design · "+product.title,`<div class="window-body detail">
    <a href="#/products">返回产品设计</a><h2>${product.title}</h2>
    ${product.summary ? "<p>"+product.summary+"</p>" : '<p class="label">案例资料待补</p>'}
    ${entry||qr ? '<div class="buttons">'+entry+qr+'</div>' : ""}
    ${sections}
  </div>`);
}
function motto() {
  return piece("✉  My Motto", '<div class="window-body"><div class="letter"><p>总是播种，常常期待，有时收获。</p><small>vey</small></div></div>',true);
}
function render() {
  bootAnimation?.cancel();
  const route=currentRoute();
  if(modal.open) modal.close();
  const wasIntro=!intro.hidden;
  const previousApp=activeApp;
  const app=Object.hasOwn(apps,route.app)?route.app:"";
  const showIntro=!route.app;
  intro.hidden=!showIntro;
  desktop.hidden=showIntro;
  document.title=app?apps[app]+"｜vey":showIntro?"vey｜王薇的个人作品集":"vey｜个人桌面";
  if(showIntro){
    activeApp="";
    startMeadow();
    startLoading();
    if(!wasIntro){window.scrollTo(0,0);boot.focus({preventScroll:true});}
    return;
  }
  finishLoading(false);
  stopMeadow();
  activeApp=app;
  idle.hidden=!!app;
  host.hidden=!app;
  host.innerHTML=app==="about"?about():app==="journey"?journey():app==="products"?productDesign(route.product):app==="portfolio"?portfolio(route):app==="motto"?motto():"";
  document.getElementById("task-name").textContent=apps[app]||"Desktop";
  for(const launcher of launchers){
    if(launcher.dataset.app===app)launcher.setAttribute("aria-current","page");
    else launcher.removeAttribute("aria-current");
  }
  const heading=app?document.getElementById("window-title"):launchers.find(link=>link.dataset.app===previousApp)||document.getElementById("desk-heading");
  heading?.focus({preventScroll:true});
  const restore=savedList&&app==="portfolio"&&!route.work&&savedList.url===location.hash;
  if(restore){const old=savedList;savedList=null;requestAnimationFrame(()=>{host.querySelector('[data-detail="'+old.id+'"]')?.focus({preventScroll:true});window.scrollTo(0,old.scroll);});}
  else window.scrollTo(0,0);
}

function showPhoto(trigger,index) {
  const [file,title]=photos[index];
  openPreview(trigger,title,file);
  if(index>1)return;
  const controls=document.createElement("div");
  controls.className="photo-control";
  const counter=document.createElement("span");
  counter.textContent=(index+1)+" / 2";
  const next=document.createElement("button");
  next.type="button";next.className="button";
  next.textContent=index===0?"下一张":"上一张";
  next.addEventListener("click",()=>{showPhoto(trigger,1-index);modalBody.querySelector(".photo-control button").focus();});
  controls.append(counter,next);
  modalBody.append(controls);
}
function openPreview(trigger,title,image,file) {
  returnFromModal=trigger;
  document.getElementById("media-title").textContent=title;
  modalBody.replaceChildren();
  const element=document.createElement(file?"video":"img");
  const isDocumentary=file==="insect.mp4";
  let chapterPicker;
  if(file){
    element.controls=true; element.playsInline=true; element.poster="assets/"+image;
    if(isDocumentary){
      let currentChapter=0;
      chapterPicker=document.createElement("label");
      chapterPicker.className="photo-control";
      const select=document.createElement("select");
      const files=Array.from({length:7},(_,i)=>{
        const start=i*3, end=i===6?"18:47":String(start+3).padStart(2,"0")+":00";
        const option=document.createElement("option");
        option.value=String(i);
        option.textContent=String(start).padStart(2,"0")+":00 – "+end;
        select.append(option);
        return "media/insect-"+String(i).padStart(2,"0")+".mp4";
      });
      function playChapter(index, autoplay){
        currentChapter=index;
        select.value=String(index);
        element.src=files[index];
        if(autoplay)element.play().catch(()=>{});
      }
      select.addEventListener("change",()=>playChapter(Number(select.value),true));
      element.addEventListener("ended",()=>{if(currentChapter+1<files.length)playChapter(currentChapter+1,true);});
      chapterPicker.append("完整影片 · 选段",select);
      playChapter(0,false);
    }else{
      element.src="media/"+file;
    }
    element.addEventListener("error",()=>{
      const message=document.createElement("p");message.className="media-caption";message.textContent="视频暂时无法播放。";
      const link=document.createElement("a");link.href=element.currentSrc||element.src;link.textContent="打开视频文件";
      message.append(" ",link);modalBody.append(message);
    },{once:true});
  }else{element.src="assets/"+image;element.alt=title;}
  modalBody.append(element);
  if(chapterPicker)modalBody.append(chapterPicker);
  if(!modal.open)modal.showModal();
  if(file)element.play().catch(()=>{});
}
host.addEventListener("click",event=>{
  const detail=event.target.closest("[data-detail]");
  if(detail){
    savedList={id:detail.dataset.detail,url:location.hash,scroll:scrollY};
    return;
  }
  const button=event.target.closest("[data-photo],[data-media],[data-journey-photo],[data-qr],[data-product-shot]");
  if(!button)return;
  if(button.hasAttribute("data-photo")){
    showPhoto(button,Number(button.dataset.photo));
  }else if(button.hasAttribute("data-journey-photo")){
    const [file,title]=journeyPhotos[button.dataset.journeyPhoto];
    openPreview(button,title,file);
  }else if(button.hasAttribute("data-qr")||button.hasAttribute("data-product-shot")){
    const {product}=currentRoute();
    if(button.hasAttribute("data-qr")){
      if(product?.qr)openPreview(button,product.title+" · 体验码",product.qr);
    }else{
      const [key,index]=button.dataset.productShot.split(":");
      const shot=product?.[key]?.screenshots?.[Number(index)];
      if(shot)openPreview(button,shot.caption,shot.file);
    }
  }else{
    const item=works.find(work=>work.id===button.dataset.media);
    if(item)openPreview(button,item.title,item.cover,item.media);
  }
});
modal.querySelector(".close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",event=>{if(event.target===modal)modal.close();});
modal.addEventListener("close",()=>{
  const video=modalBody.querySelector("video");
  if(video){video.pause();video.removeAttribute("src");video.load();}
  modalBody.replaceChildren();
  returnFromModal?.focus({preventScroll:true});
  returnFromModal=null;
});

const flightTime=4550;
const introKey="vey-meadow-flight";
let introSeen=false, loadingTimer=0, flightFrame=0;
try { introSeen=sessionStorage.getItem(introKey)==="seen"; } catch {}
function playFlight() {
  const ctx=flightCanvas.getContext("2d");
  if(!ctx)return;
  let seed=701;
  const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  const colors=["#28443b","#3b5b4b","#142d2a","#324c3b"];
  const blossoms=["#bf809d","#8d86b6","#dbae72","#b89391"];
  const plants=Array.from({length:160},()=>{
    const side=random()<.5?-1:1;
    return {x:side*(1.55+random()*(4.8+1.1*side)),z:1.4+40*random(),
      height:.16+random()*.8,tilt:random()-.33,color:colors[Math.floor(random()*4)],
      bloom:random()<.23?blossoms[Math.floor(random()*4)]:null,phase:random()*7};
  }).sort((a,b)=>b.z-a.z);
  let w=0,h=0;
  const start=performance.now();
  function draw(now) {
    const p=Math.min(1,(now-start)/flightTime);
    const nextW=flightCanvas.clientWidth,nextH=flightCanvas.clientHeight;
    if(!nextW||!nextH)return;
    if(nextW!==w||nextH!==h){
      w=nextW;h=nextH;
      const ratio=Math.min(devicePixelRatio||1,1.5);
      flightCanvas.width=w*ratio;flightCanvas.height=h*ratio;
      ctx.setTransform(ratio,0,0,ratio,0,0);
    }
    ctx.clearRect(0,0,w,h);
    const travel=Math.min(1,p/.91);
    const cameraZ=travel*(19+12*travel);
    const cameraX=.50*Math.sin(travel*Math.PI*2-.4);
    const focal=Math.min(w,h)*.83;
    const fade=Math.min(1,4*p)*Math.min(1,Math.max(0,(.96-p)*5));
    for(const plant of plants){
      const depth=plant.z-cameraZ;
      if(depth<.6||depth>23)continue;
      const scale=focal/depth,x=w/2+(plant.x-cameraX)*scale,y=h*.57+(.77+.028*Math.sin(16*p))*scale;
      if(x < -120 || x > w+120 || y<h*.55)continue;
      const length=plant.height*scale,tip=x+(plant.tilt+.17*Math.sin(12*p+plant.phase))*length;
      const alpha=fade*Math.min(1,(23-depth)*.1)*Math.min(1,(depth-.6)*1.8);
      ctx.globalAlpha=.66*alpha;
      ctx.strokeStyle=plant.color;ctx.lineWidth=Math.max(.65,scale*.018);
      ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x,y-length*.48,tip-length*.24,y-length*.78,tip,y-length);
      ctx.stroke();
      if(plant.bloom && length>4){
        ctx.fillStyle=plant.bloom;ctx.globalAlpha=.73*alpha;
        const petal=Math.min(6.2,Math.max(1.2,scale*.019));
        for(let pet=0;pet<4;pet++){
          const angle=pet*Math.PI/2;
          ctx.beginPath();ctx.arc(tip+Math.cos(angle)*petal,y-length+Math.sin(angle)*petal,petal*.7,0,Math.PI*2);ctx.fill();
        }
      }
    }
    ctx.globalAlpha=1;
    if(p<1&&!loading.hidden)flightFrame=requestAnimationFrame(draw);
  }
  flightFrame=requestAnimationFrame(draw);
}
function startLoading() {
  if(introSeen||motion.matches||!loading.hidden)return;
  loading.hidden=false;
  crt.inert=true;
  intro.classList.add("is-loading");
  loading.classList.add("is-playing");
  playFlight();
  loadingTimer=setTimeout(()=>finishLoading(true),flightTime+160);
}
function finishLoading(restoreFocus) {
  if(loading.hidden)return;
  const focused=restoreFocus&&loading.contains(document.activeElement);
  clearTimeout(loadingTimer);
  cancelAnimationFrame(flightFrame);
  loading.hidden=true;
  crt.inert=false;
  intro.classList.remove("is-loading");
  loading.classList.remove("is-playing");
  introSeen=true;
  try { sessionStorage.setItem(introKey,"seen"); } catch {}
  if(focused)boot.focus({preventScroll:true});
}
skipLoading.addEventListener("click",()=>finishLoading(true));
document.getElementById("replay-intro").addEventListener("click",()=>{introSeen=false;});
loading.addEventListener("animationend",event=>{
  if(event.target===loading&&event.animationName==="loading-exit")finishLoading(true);
});

function syncSound(){
  sound.setAttribute("aria-pressed",String(soundEnabled));sound.textContent="开机声："+(soundEnabled?"开":"关");
}
sound.addEventListener("click",()=>{
  soundEnabled=!soundEnabled;syncSound();
  try{localStorage.setItem("vey-boot-sound",soundEnabled?"on":"off");}catch{}
});
syncSound();
let audio;
function bootChime(){
  if(!soundEnabled)return;
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  try{
    audio??=new Context();
    audio.resume().catch(()=>{});
    const start=audio.currentTime;
    [523.25,659.25,783.99].forEach((pitch,index)=>{
      const tone=audio.createOscillator(), gain=audio.createGain(), when=start+.075*index;
      tone.type="sine";tone.frequency.value=pitch;tone.connect(gain);gain.connect(audio.destination);
      gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(.085,when+.025);
      gain.gain.exponentialRampToValueAtTime(.0001,when+.32);
      tone.start(when);tone.stop(when+.33);
    });
  }catch{}
}
boot.addEventListener("click",event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(bootAnimation?.playState==="running")return;
  bootChime();
  if(motion.matches||!intro.animate){location.hash="/desktop";return;}
  const glass=intro.querySelector(".glass").getBoundingClientRect();
  const x=glass.left+glass.width/2, y=glass.top+glass.height/2;
  intro.style.transformOrigin=x+"px "+y+"px";
  const scale=Math.max(innerWidth/glass.width,innerHeight/glass.height)*1.08;
  bootAnimation=intro.animate([{transform:"scale(1)",opacity:1},{transform:"scale("+scale+")",opacity:.12}],{duration:600,easing:"cubic-bezier(.42,0,.23,1)",fill:"forwards"});
  bootAnimation.finished.then(()=>{location.hash="/desktop";}).catch(()=>{});
});
window.addEventListener("hashchange",render);
const clock=document.getElementById("clock");
function updateClock(){const now=new Date();clock.textContent=now.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"});clock.dateTime=now.toISOString();}
updateClock();setInterval(updateClock,30000);

const pixel={
products:[".....bbbbbb.....","...bbwwwwwwbb...","...bwwccccwwb...","...bwcbccbcwb...","...bwcbbbbcwb...","...bwcbggbcwb...","...bwcbggbcwb...","...bwcbbbbcwb...","...bwccccccwb...","...bwwwwwwwwb...","...bwwwbbwwwb...","....bbbbbbbb...."],
about:["...bbb...bbb...","..bpppb.bpppb..",".bphpppbpppppb.","bphpppppppppppb","bpppppppppppppb",".bpppppppppppb.","..bpppppppppb..","...bpppppppb...","....bpppppb....",".....bpppb.....","......bpb......",".......b......."],
journey:[".....bbbbbb.....","...bbccggccbb...","..bccgggggcccbb.",".bccgggcgccccccb",".bccggcccccgcccb","bccccggccgggcccb","bcccggggcggccccb","bccccggccggccccb",".bccccggccccccb.",".bccccggccccccb.","..bccccccccccb..","...bbccccccbb...",".....bbbbbb....."],
portfolio:["..bbbbbbbbbbbb..",".bwwwwwwwwwwwwb.",".bwbccccccccbwb.",".bwbcccgccccbwb.",".bwbccccccccbwb.",".bwbccccccccbwb.",".bwbccccccccbwb.",".bwbbbbbbbbbbwb.",".bwwwwwwwwwhwwb.","..bbbbbbbbbbbb..",".....bwwwwb.....","...bbwwwwwwbb...","..bbbbbbbbbbbb.."],
motto:["..bbbbbbbbbbbb..",".bwwwwwwwwwwwwb.",".bpwwwwwwwwwwpb.",".bwpwwwwwwwwpwb.",".bwwpwwwwwwpwwb.",".bwwwpwwwwpwwwb.",".bwwwwpwwpwwwwb.",".bwwwwwppwwwwwb.",".bwwwwppppwwwwb.",".bwwwwwppwwwwwb.",".bwwwwwwwwwwwwb.","..bbbbbbbbbbbb.."]
};
const swatches={b:"#263f67",p:"#e299b5",h:"#fce2ec",c:"#86b8db",g:"#a4c69c",w:"#fff3d9"};
for(const button of launchers){
  const ctx=button.querySelector("canvas").getContext("2d");
  pixel[button.dataset.app].forEach((row,y)=>[...row].forEach((color,x)=>{
    if(swatches[color]){ctx.fillStyle=swatches[color];ctx.fillRect(x+2,y+3,1,1);}
  }));
}

const meadow=document.getElementById("meadow");
const paint=meadow.getContext("2d");
let meadowFrame=0, blades=[], w=0,h=0;
function sizeMeadow(){
  const box=meadow.getBoundingClientRect();
  if(!box.width)return;
  const dpr=Math.min(devicePixelRatio,1.5);
  w=box.width;h=box.height;meadow.width=w*dpr;meadow.height=h*dpr;paint.setTransform(dpr,0,0,dpr,0,0);
  let seed=332;
  const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  blades=Array.from({length:w<600?100:210},()=>{
    const x=rand()*w,y=h*(.72+rand()*.34);
    return {x,y,len:(.38+(y/h-.7)*2.6)*(9+rand()*32), phase:rand()*4, width:1+rand()*1.5, color:["#416766","#354f58","#527267","#597675"][Math.floor(rand()*4)]};
  });
}
function renderMeadow(ms){
  paint.clearRect(0,0,w,h);
  for(const b of blades){
    const wind=Math.sin(ms*.0021+b.x*.0035)+.42*Math.sin(ms*.0032+b.phase);
    const sway=motion.matches?4:(.45+b.len/32)*(12+wind*14);
    paint.beginPath();paint.moveTo(b.x,b.y);paint.bezierCurveTo(b.x+b.width,b.y-b.len*.38,b.x+sway*.55,b.y-b.len*.88,b.x+sway,b.y-b.len*.86);
    paint.lineWidth=b.width;paint.strokeStyle=b.color;paint.globalAlpha=.63;paint.stroke();
  }
  if(!motion.matches&&!intro.hidden)meadowFrame=requestAnimationFrame(renderMeadow);
}
function startMeadow(){cancelAnimationFrame(meadowFrame);sizeMeadow();renderMeadow(0);}
function stopMeadow(){cancelAnimationFrame(meadowFrame);}
window.addEventListener("resize",()=>{if(!intro.hidden)startMeadow();});
motion.addEventListener?.("change",()=>{if(motion.matches)finishLoading(true);if(!intro.hidden)startMeadow();});
render();
