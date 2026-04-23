import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const canvas = document.getElementById("canvas")

const scene = new THREE.Scene();

const textureLoader = new THREE.TextureLoader();
const starText = textureLoader.load("./textures/circle_05.png")
const starText1 = textureLoader.load("./textures/slash_01.png")
const size = {
    width: window.innerWidth,
    height: window.innerHeight
}

const camera = new THREE.PerspectiveCamera(75, size.width/size.height , 1 , 1000);
camera.position.set(0,0,1);
scene.add(camera);

const controls = new OrbitControls(camera,canvas)
controls.enableDamping = true
//---------------------------------------------
const pointGeo = new THREE.BufferGeometry();
const position = new Float32Array(900 * 3);
const color = new Float32Array(900 * 3);

for (let i = 0 ; i< (900*3) ;i++){
    position[i] = (Math.random() - 0.5 ) * 30
    color[i] = Math.random()
}

pointGeo.setAttribute("position", new THREE.BufferAttribute(position,3))
pointGeo.setAttribute("color", new THREE.BufferAttribute(color,3))


const pointMat = new THREE.PointsMaterial({color:"white",size: 0.08 , sizeAttenuation: true})
pointMat.transparent = true;
pointMat.alphaMap = starText;
pointMat.depthWrite = false;
// pointMat.vertexColors = true

const particals = new THREE.Points(pointGeo,pointMat);
particals.rotation.z = Math.PI / 3
scene.add(particals)
//--------------------------------------------------------------
const pointGeo1 = new THREE.BufferGeometry();
const position1 = new Float32Array(1 * 3);

for (let i = 0 ; i< (1*3) ;i++){
    position1[i] = (Math.random() - 0.5 ) * 30
}

pointGeo1.setAttribute("position", new THREE.BufferAttribute(position1,3))

const pointMat1 = new THREE.PointsMaterial({color:"white",size: 1.8 , sizeAttenuation: true})
pointMat1.transparent = true;
pointMat1.alphaMap = starText1;
pointMat1.depthWrite = false;
pointMat1.blending = THREE.AdditiveBlending

const particals1 = new THREE.Points(pointGeo1,pointMat1);
particals1.rotation.z = Math.PI / 3
scene.add(particals1)

const rendrer = new THREE.WebGLRenderer({
    canvas
})
rendrer.setSize(size.width,size.height);

const timer = new THREE.Timer();
timer.connect(document)

const tick = ()=>{
    
    timer.update()
    const timeElapsed = timer.getElapsed()
    
    controls.update()
    
    
    pointGeo.rotateY(timeElapsed/16000)
    // pointGeo.rotateX(timeElapsed/16000)


    rendrer.render(scene,camera)
    window.requestAnimationFrame(tick)
}

tick()