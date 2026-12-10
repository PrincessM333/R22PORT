import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const mount = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#f4f1eb');
scene.fog = new THREE.Fog('#f4f1eb', 12, 24);
const camera = new THREE.PerspectiveCamera(36, innerWidth/innerHeight, .1, 100);
camera.position.set(8.7,6.2,10.5);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera,renderer.domElement);
controls.target.set(0,1.45,0); controls.enableDamping=true; controls.dampingFactor=.06;
controls.minDistance=7; controls.maxDistance=17; controls.maxPolarAngle=Math.PI*.49;
controls.minPolarAngle=.18; controls.enablePan=false;

scene.add(new THREE.HemisphereLight(0xffffff,0xc7b9a5,2.0));
const keyLight=new THREE.DirectionalLight(0xffffff,3.2); keyLight.position.set(-4,9,6); keyLight.castShadow=true; keyLight.shadow.mapSize.set(2048,2048); scene.add(keyLight);
const warm=new THREE.PointLight(0xffc48b,38,9); warm.position.set(-2.4,3.2,-2.7); scene.add(warm);

const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const cream=mat('#e9e2d6'), wall=mat('#f5f1e9'), floorMat=mat('#c9bca9'), wood=mat('#8a5d43'), dark=mat('#292b2d',.4), red=mat('#c83d31'), black=mat('#17191b',.3), fabric=mat('#b7aaa0'), skin=mat('#d7a17d'), pants=mat('#333a45'), shoe=mat('#eee8df');
const room=new THREE.Group(); scene.add(room);
function box(parent,w,h,d,material,x,y,z,cast=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m}
box(room,10,.2,8,floorMat,0,-.1,0);
box(room,10,5,.18,wall,0,2.4,-4);
box(room,.18,5,8,wall,-5,2.4,0);
box(room,10,.15,8,cream,0,4.95,0,false);
// floor trim
box(room,10,.12,.12,cream,0,.04,-3.88,false); box(room,.12,.12,8,cream,-4.88,.04,0,false);
// back wall artwork
box(room,1.55,1.15,.07,wood,-2.8,3.05,-3.87);
box(room,1.38,.98,.04,red,-2.8,3.05,-3.81);
box(room,.8,.08,.04,cream,-2.8,3.05,-3.77,false);
box(room,.08,.65,.04,cream,-2.8,3.05,-3.77,false);
// window on left wall
box(room,.08,2.2,2.7,dark,-4.88,2.9,-1.5);
box(room,.09,2.0,2.5,mat('#b7c7c7',.4),-4.82,2.9,-1.5);
box(room,.12,.08,2.7,cream,-4.72,2.9,-1.5); box(room,.12,2.2,.08,cream,-4.72,2.9,-1.5);

// rug
const rug=box(room,5,.035,3.5,mat('#72775b'),.25,.02,.6,false); rug.rotation.y=-.08;
// desk facing camera/front
const desk=new THREE.Group(); room.add(desk);
box(desk,4.2,.16,1.35,wood,.1,1.65,-1.55);
for(const x of [-1.75,1.95]) for(const z of [-2.05,-1.05]) box(desk,.12,1.62,.12,dark,x,.82,z);
// drawers
box(desk,.8,.5,1.0,wood,-1.2,1.35,-1.55);
for(let i=0;i<2;i++){box(desk,.5,.015,.02,black,-1.2,1.43-i*.18,-1.03)}
// monitor / laptop
const laptop=new THREE.Group(); laptop.position.set(.25,1.76,-1.65); desk.add(laptop);
const base=box(laptop,1.35,.07,.88,dark,0,.08,.12); base.rotation.x=-.04;
const screenFrame=box(laptop,1.35,.88,.075,black,0,.52,-.28); screenFrame.rotation.x=-.12;
const screen=box(laptop,1.19,.7,.018,mat('#a8b7b6',.35),0,.53,-.235); screen.rotation.x=-.12;
// screen graphic blocks
box(laptop,.82,.055,.02,red,0,.67,-.21,false);
box(laptop,.55,.025,.02,cream,0,.52,-.205,false);
box(laptop,.38,.025,.02,cream,0,.43,-.205,false);
const keys=mat('#55585a'); for(let r=0;r<3;r++)for(let c=0;c<8;c++)box(laptop,.09,.012,.07,keys,-.49+c*.14,.125+r*.01,-.12+r*.12,false);
const laptopHit=box(laptop,1.65,1.25,1.2,mat('#ffffff',1),0,.52,0,false); laptopHit.material.transparent=true;laptopHit.material.opacity=0;

// chair
const chair=new THREE.Group(); room.add(chair); chair.position.set(.25,0,.15);
const seat=box(chair,1.05,.2,1.0,dark,0,.85,0); 
const back=box(chair,1.05,1.45,.18,fabric,0,1.62,.42); back.rotation.x=.08;
const stem=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,.65,16),dark);stem.position.set(0,.42,0);chair.add(stem);
const foot=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.09,5),dark);foot.position.y=.12;chair.add(foot);
for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const leg=box(chair,.65,.08,.12,dark,Math.cos(a)*.32,.1,Math.sin(a)*.32);leg.rotation.y=-a;}

// Stylized seated character, facing laptop (-Z)

// plant and pot
const potMat=mat('#c77b5f');const pot=new THREE.Mesh(new THREE.CylinderGeometry(.28,.22,.45,16),potMat);pot.position.set(-3.6,.23,-2.8);room.add(pot);
for(let i=0;i<5;i++){const leaf=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.7,4,8),mat('#66806a'));leaf.position.set(-3.6+Math.sin(i*1.25)*.25,.75,-2.8+Math.cos(i*1.25)*.2);leaf.rotation.z=(i-2)*.3;leaf.rotation.x=.3;room.add(leaf)}

// lamp, headphones, phone interactive objects
const lamp=new THREE.Group();room.add(lamp);lamp.position.set(-1.25,1.75,-1.5);
const lampBase=new THREE.Mesh(new THREE.CylinderGeometry(.23,.27,.08,24),dark);lampBase.position.y=.04;lamp.add(lampBase);
const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,.75,12),dark);pole.position.set(0,.42,0);pole.rotation.z=-.25;lamp.add(pole);
const shade=new THREE.Mesh(new THREE.ConeGeometry(.34,.4,24,1,true),mat('#d6c2a4'));shade.position.set(-.18,.85,0);shade.rotation.z=Math.PI;lamp.add(shade);
const lampBulb=new THREE.PointLight(0xffbd75,16,4);lampBulb.position.set(-.18,.62,0);lamp.add(lampBulb);
const headphones=new THREE.Group();room.add(headphones);headphones.position.set(1.55,1.77,-1.5);
const band=new THREE.Mesh(new THREE.TorusGeometry(.27,.055,10,24,Math.PI),dark);band.rotation.z=Math.PI;band.position.y=.18;headphones.add(band);
for(const x of [-.27,.27]){const cup=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.16,16),black);cup.rotation.z=Math.PI/2;cup.position.set(x,.17,0);headphones.add(cup)}
const phone=box(room,.32,.55,.08,black,2.05,1.96,-1.65);phone.rotation.z=-.12;
box(room,.23,.39,.015,mat('#a9b9b8'),2.05,1.97,-1.60,false);

// clickable invisible target meshes
const targets=[];
function target(mesh,type,label){mesh.userData={type,label};targets.push(mesh)}
target(laptopHit,'projects','LAPTOP'); target(lampBulb,'about','DESK LAMP'); target(headphones,'experience','HEADPHONES'); target(phone,'contact','PHONE');

// click areas for target objects using invisible larger meshes
function hit(parent, dims, pos, type,label){const h=new THREE.Mesh(new THREE.BoxGeometry(...dims),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.position.set(...pos);parent.add(h);target(h,type,label)}
hit(lamp,[.9,1.4,.8],[0,.55,0],'about','DESK LAMP');
hit(headphones,[.9,.8,.6],[0,.2,0],'experience','HEADPHONES');
hit(room,[.6,.9,.5],[2.05,2,-1.65],'contact','PHONE');

const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
let hovered=null;
const label=document.querySelector('#objectLabel');
function onMove(e){pointer.x=(e.clientX/innerWidth)*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(targets,true)[0];const obj=hit?.object;const data=obj?.userData?.type?obj.userData:obj?.parent?.userData;hovered=data?.type?obj:null;label.style.opacity=data?.type?'1':'0';if(data?.label)label.innerHTML=data.label+' <span>↗</span>';renderer.domElement.style.cursor=data?.type?'pointer':'grab'}
renderer.domElement.addEventListener('pointermove',onMove);
renderer.domElement.addEventListener('click',()=>{raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(targets,true)[0];let obj=hit?.object;let data=obj?.userData?.type?obj.userData:obj?.parent?.userData;if(data?.type)openModal(data.type)});

const backdrop=document.querySelector('#modalBackdrop'), title=document.querySelector('#modalTitle'), kicker=document.querySelector('#modalKicker'), content=document.querySelector('#modalContent');
const sections={
 projects:{k:'01 / SELECTED WORK',t:'Things I’ve made',html:`<div class="project-grid">
 <article class="project"><small>WEB DESIGN · 01</small><div><h3>R22 Studio</h3><p>Experimental digital studio and creative portfolio.</p><a href="https://princessm333.github.io/R22/#work" target="_blank">VIEW PROJECT ↗</a></div></article>
 <article class="project"><small>WEB DEVELOPMENT · 02</small><div><h3>Pokédex</h3><p>A Pokémon browsing project built for the web.</p><a href="https://github.com/AriesnavaL/Pokedex" target="_blank">VIEW PROJECT ↗</a></div></article>
 <article class="project"><small>BRANDING · 03</small><div><h3>Classic Chili Garlic</h3><p>A product-focused shopping website concept.</p><a href="#" onclick="return false">CASE STUDY SOON</a></div></article>
 <article class="project"><small>EXPERIMENT · 04</small><div><h3>More coming</h3><p>New ideas, interfaces, and digital experiences.</p><a href="mailto:hello@r22.studio">LET’S COLLABORATE ↗</a></div></article></div>`},
 about:{k:'02 / THE CREATIVE BEHIND THE SCREEN',t:'A little about me',html:`<p class="modal-copy">I’m a web development student and creative who enjoys building websites, shaping visual identities, and turning ideas into digital experiences. I’m currently growing my skills in front-end development and UI/UX design.</p><div class="skill-list"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Figma</span><span>UI/UX Design</span><span>Graphic Design</span><span>Three.js · Learning</span></div>`},
 experience:{k:'03 / WHAT I BRING',t:'Experience & skills',html:`<div class="experience"><strong>Technician Coordinator</strong><span>Philseven Corp. · Jun 2024 — Jun 2025</span><p class="modal-copy">Service request scheduling, parts monitoring, reporting, and client coordination.</p></div><div class="experience"><strong>Payment Officer</strong><span>Shuangma · Jan 2023 — Nov 2023</span><p class="modal-copy">Payment processing, transaction monitoring, and customer support.</p></div><div class="experience"><strong>Front-end & Visual Design</strong><span>Independent projects · Ongoing</span><p class="modal-copy">Building responsive websites and exploring digital design.</p></div>`},
 contact:{k:'04 / LET’S CONNECT',t:'Have a project in mind?',html:`<p class="modal-copy">Have an idea, a project, or just want to say hello? I’d love to hear from you.</p><div class="contact-row"><a class="contact-link" href="mailto:hello@r22.studio">EMAIL ME ↗</a><a class="contact-link" href="https://github.com/AriesnavaL" target="_blank">GITHUB ↗</a><a class="contact-link" href="https://princessm333.github.io/R22/#work" target="_blank">PORTFOLIO ↗</a></div>`}
};
function openModal(type){const s=sections[type];if(!s)return;kicker.textContent=s.k;title.textContent=s.t;content.innerHTML=s.html;backdrop.classList.add('open')}
function closeModal(){backdrop.classList.remove('open')}
document.querySelector('#modalClose').addEventListener('click',closeModal);backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.querySelector('#resetView').addEventListener('click',()=>{camera.position.set(8.7,6.2,10.5);controls.target.set(0,1.45,0);controls.update()});
setTimeout(()=>{document.querySelector('.toast').style.opacity='0'},5500);

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const t = clock.getElapsedTime();

    // Lamp animation
    lampBulb.intensity = 15 + Math.sin(t * 2) * 0.5;

    controls.update();
    renderer.render(scene, camera);
}

animate();
