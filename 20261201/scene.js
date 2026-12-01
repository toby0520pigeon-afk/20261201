
bench.position.set(x, platformY + 0.04, z);
bench.rotation.y = z > 0 ? Math.PI : 0;
scene3D.add(bench);
addBox(0, 0.9, 0, 2.5, 0.18, 0.75, COLORS.wood, bench);
addBox(0, 1.55, -0.3, 2.5, 1.0, 0.15, COLORS.wood, bench);

for (const side of [-0.9, 0.9]) {
  addBox(side, 0.45, 0, 0.15, 0.9, 0.15, COLORS.metal, bench);
}
}

/* ============================================= */
// 路燈
/* ============================================= */

function createLamp(x, z) {
const lamp = new THREE.Group();
lamp.position.set(x, platformY, z);
lamp.rotation.y = z > 0 ? Math.PI / 2 : -Math.PI / 2;
scene3D.add(lamp);

addCylinder(0, 0.12, 0, 0.24, 0.24, 0.22, 0x555b5c, lamp, 8);
addCylinder(0, 1.5, 0, 0.09, 0.12, 3, COLORS.metal, lamp, 8);
addBox(0.3, 3.0, 0, 0.7, 0.12, 0.12, COLORS.metal, lamp);
addBox(0.65, 2.82, 0, 0.46, 0.1, 0.38, 0x3d4548, lamp);
addPolySphere(0.65, 2.76, 0, 0.2, 0xffe5a0, lamp);

const light = new THREE.PointLight(0xffe6a0, 0.18, 5);
light.position.set(0.65, 2.8, 0);
lamp.add(light);
}

/* ============================================= */
// 公園配置
/* ============================================= */

function createParkObjects() {
createTree(-19, -3);
createTree(-14, 3);
createTree(-18, 2, true);
createBench(-13.2, -4.25);
createLamp(-20, 4);

createTree(-3, -3);
createTree(2, 3);
createTree(3, -3, true);
createBench(1.5, -4.25);
createLamp(-3, 4);

createTree(13, -3);
createTree(19, 3);
createTree(18, -3, true);
createBench(13.2, 4.25);
createLamp(20, 4);
}

/* ============================================= */
// 人物模型
/* ============================================= */

function createPerson(color, bicycle = false) {
const person = new THREE.Group();
const body = new THREE.Group();
person.add(body);

// 身體與脖子
addCylinder(0, 1.05, 0, 0.28, 0.3, 0.8, color, body, 7);
addCylinder(0, 1.48, 0, 0.12, 0.13, 0.2, 0xf0bd91, body, 7);

// 頭部
addPolySphere(0, 1.7, 0, 0.35, 0xf0bd91, body);

// 頭頂短髮：使用貼合頭型的低多邊形髮片
const hairCap = new THREE.Mesh(
  new THREE.SphereGeometry(
    0.354, 9, 6,
    0, Math.PI * 2,
    0, Math.PI * 0.48
  ),
  material(0x40302a)
);

hairCap.position.set(0, 1.7, -0.012);
hairCap.scale.set(1.0, 0.92, 1.0);
hairCap.castShadow = true;
body.add(hairCap);

// 前額瀏海：使用扁平三角髮束
const fringeMaterial = new THREE.MeshStandardMaterial({
  color: 0x40302a,
  roughness: 0.9,
  side: THREE.DoubleSide
});

const fringePositions = [
  { x: -0.19, y: 1.91, width: 0.12, length: 0.15 },
  { x: -0.065, y: 1.925, width: 0.13, length: 0.19 },
  { x: 0.07, y: 1.92, width: 0.13, length: 0.17 },
  { x: 0.19, y: 1.9, width: 0.11, length: 0.14 }
];

fringePositions.forEach((lock, index) => {
  const geometry = new THREE.BufferGeometry();
  const halfWidth = lock.width / 2;

  const vertices = new Float32Array([
    lock.x - halfWidth, lock.y + 0.07, 0.275,
    lock.x + halfWidth, lock.y + 0.07, 0.275,
    lock.x + (index % 2 === 0 ? 0.012 : -0.012),
    lock.y - lock.length, 0.315
  ]);

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(vertices, 3)
  );

  geometry.computeVertexNormals();

  const fringe = new THREE.Mesh(
    geometry,
    fringeMaterial
  );

  fringe.castShadow = true;
  body.add(fringe);
});

// 頭部兩側短髮
addPolySphere(-0.285, 1.68, 0.035, 0.065, 0x40302a, body);
addPolySphere(0.285, 1.68, 0.035, 0.065, 0x40302a, body);

// 後腦勺短髮
const backHair = addPolySphere(
  0, 1.61, -0.245,
  0.15, 0x40302a, body
);

backHair.scale.set(1.0, 0.75, 0.55);

// 眼睛與鼻子
addPolySphere(-0.13, 1.73, 0.29, 0.045, 0x252525, body);
addPolySphere(0.13, 1.73, 0.29, 0.045, 0x252525, body);
addPolySphere(0, 1.63, 0.34, 0.045, 0xe6a47d, body);

// 衣領
addBox(0, 1.43, 0.04, 0.34, 0.09, 0.3, 0xf0d9b5, body);

// 騎士背包
if (bicycle) {
  addBox(0, 1.05, -0.27, 0.32, 0.42, 0.2, 0x3b5365, body);
}

// 左手
const leftArm = new THREE.Group();
leftArm.position.set(-0.34, 1.35, 0);
body.add(leftArm);

addCylinder(0, -0.3, 0, 0.09, 0.11, 0.65, color, leftArm, 6);

// 右手
const rightArm = new THREE.Group();
rightArm.position.set(0.34, 1.35, 0);
body.add(rightArm);

addCylinder(0, -0.3, 0, 0.09, 0.11, 0.65, color, rightArm, 6);

// 左腿
const leftLeg = new THREE.Group();
leftLeg.position.set(-0.17, 0.7, 0);
body.add(leftLeg);

addCylinder(0, -0.3, 0, 0.11, 0.13, 0.65, COLORS.metal, leftLeg, 6);

// 右腿
const rightLeg = new THREE.Group();
rightLeg.position.set(0.17, 0.7, 0);
body.add(rightLeg);

addCylinder(0, -0.3, 0, 0.11, 0.13, 0.65, COLORS.metal, rightLeg, 6);

// 鞋子
addBox(0, -0.62, 0.08, 0.2, 0.12, 0.34, 0x292929, leftLeg);
addBox(0, -0.62, 0.08, 0.2, 0.12, 0.34, 0x292929, rightLeg);

let wheels = [];

if (bicycle) {
  // 建立腳踏車群組
  const bicycleFrame = new THREE.Group();
  bicycleFrame.rotation.y = -Math.PI / 2;
  bicycleFrame.position.y = 0.14;
  person.add(bicycleFrame);

  // 車輪
  const wheelGeometry = new THREE.TorusGeometry(0.48, 0.055, 6, 12);
  const wheelMaterial = material(0x303030);

  const wheel1 = new THREE.Mesh(wheelGeometry, wheelMaterial);
  const wheel2 = new THREE.Mesh(wheelGeometry, wheelMaterial);

  wheel1.position.set(0.75, 0.5, 0);
  wheel2.position.set(-0.75, 0.5, 0);

  bicycleFrame.add(wheel1, wheel2);
  wheels.push(wheel1, wheel2);

  // 車輪細節
  [wheel1, wheel2].forEach((wheel) => {
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.018, 5, 16),
      material(0xb8c0c4)
    );
    wheel.add(rim);

    const innerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.31, 0.012, 4, 16),
      material(0x7d858a)
    );
    wheel.add(innerRim);

    const hub = addCylinder(
      0, 0, 0,
      0.07, 0.07, 0.16,
      0xb8c0c4, wheel, 8
    );
    hub.rotation.x = Math.PI / 2;

    // 車輪輻條
    for (let spoke = 0; spoke < 12; spoke++) {
      const angle = spoke * Math.PI / 6;

      const spokeBar = addCylinder(
        Math.cos(angle) * 0.19,
        Math.sin(angle) * 0.19,
        0,
        0.009, 0.009, 0.4,
        0xc4cbd0, wheel, 5
      );

      spokeBar.rotation.z = angle;
    }

    // 輪胎胎紋
    for (let tread = 0; tread < 12; tread++) {
      const angle = tread * Math.PI / 6;

      const mark = addBox(
        Math.cos(angle) * 0.49,
        Math.sin(angle) * 0.49,
        0,
        0.1, 0.025, 0.025,
        0x555555, wheel
      );

      mark.rotation.z = angle;
    }
  });

  // 車架
  addCylinder(0, 0.5, 0, 0.05, 0.05, 1.5, 0x287b9b, bicycleFrame, 6).rotation.z = Math.PI / 2;

  addCylinder(-0.28, 0.85, 0, 0.045, 0.045, 0.9, 0x287b9b, bicycleFrame, 6).rotation.z = -0.7;

  addCylinder(0.38, 0.85, 0, 0.045, 0.045, 0.9, 0x287b9b, bicycleFrame, 6).rotation.z = 0.7;

  addCylinder(0.75, 0.9, 0, 0.045, 0.045, 0.7, COLORS.metal, bicycleFrame, 6).rotation.z = 0.2;

  // 車把
  const handlebar = addCylinder(
    0.75, 1.2, 0,
    0.045, 0.045, 0.82,
    COLORS.metal, bicycleFrame, 8
  );

  handlebar.rotation.x = Math.PI / 2;

  // 左右握把
  const leftGrip = addCylinder(
    0.75, 1.2, -0.43,
    0.055, 0.055, 0.22,
    0x242424, bicycleFrame, 8
  );
  leftGrip.rotation.x = Math.PI / 2;

  const rightGrip = addCylinder(
    0.75, 1.2, 0.43,
    0.055, 0.055, 0.22,
    0x242424, bicycleFrame, 8
  );
  rightGrip.rotation.x = Math.PI / 2;

  addCylinder(
    0.75, 1.2, 0,
    0.075, 0.075, 0.12,
    0x9ba3a8, bicycleFrame, 8
  ).rotation.x = Math.PI / 2;

  // 座墊
  addCylinder(-0.35, 0.9, 0, 0.07, 0.07, 0.34, 0x292929, bicycleFrame, 6);
  addCylinder(-0.35, 0.55, 0, 0.04, 0.04, 0.5, COLORS.metal, bicycleFrame, 6);

  // 腳踏板
  addCylinder(0, 0.5, 0, 0.11, 0.11, 0.16, 0x343434, bicycleFrame, 8);

  addCylinder(0.12, 0.5, 0, 0.025, 0.025, 0.4, 0xaaaaaa, bicycleFrame, 6).rotation.z = Math.PI / 2;

  addBox(0.3, 0.5, 0, 0.2, 0.07, 0.12, 0x252525, bicycleFrame);
  addBox(-0.3, 0.5, 0, 0.2, 0.07, 0.12, 0x252525, bicycleFrame);

  // 前後反光片
  addBox(0.95, 1.0, 0, 0.12, 0.2, 0.12, 0xffe28a, bicycleFrame);
  addBox(-0.9, 0.62, 0, 0.1, 0.16, 0.12, 0xd94b45, bicycleFrame);

  // 騎士姿勢
  body.rotation.x = 0.10;
  body.rotation.z = 0;
  body.position.y = 0;

  leftArm.position.set(-0.34, 1.35, 0);
  rightArm.position.set(0.34, 1.35, 0);

  leftArm.children[0].position.set(0, -0.02, 0.34);
  rightArm.children[0].position.set(0, -0.02, 0.34);

  leftArm.children[0].rotation.x = Math.PI / 2;
  rightArm.children[0].rotation.x = Math.PI / 2;

  leftArm.children[0].scale.y = 1.15;
  rightArm.children[0].scale.y = 1.15;

  addPolySphere(0, 0, 0.72, 0.095, 0xf0bd91, leftArm);
  addPolySphere(0, 0, 0.72, 0.095, 0xf0bd91, rightArm);

  leftLeg.position.set(-0.17, 0.85, 0);
  rightLeg.position.set(0.17, 0.85, 0);

  leftLeg.children[0].position.set(0, -0.12, 0);
  rightLeg.children[0].position.set(0, -0.12, 0);

  leftLeg.children[0].scale.y = 0.55;
  rightLeg.children[0].scale.y = 0.55;

  leftLeg.children[1].position.set(0, -0.25, 0.18);
  rightLeg.children[1].position.set(0, -0.25, 0.18);

  leftLeg.rotation.z = 0.08;
  rightLeg.rotation.z = -0.08;
}

return {
  group: person,
  body: body,
  leftArm: leftArm,
  rightArm: rightArm,
  leftLeg: leftLeg,
  rightLeg: rightLeg,
  wheels: wheels,
  bicycle: bicycle
};
}

/* ============================================= */
// 人物路線
/* ============================================= */

function createCharacters() {
const paths = [
  {
    points: [[-20, 0], [-16, 0], [-12, 0], [-8, 0], [-4, 0]],
    bike: true,
    color: 0x3d78c5
  },
  {
    points: [[-21, 1.85], [-16, 1.85], [-12, 1.85], [-8, 1.85], [-4, 1.85], [0, 1.85], [4, 1.85], [8, 1.85], [12, 1.85], [16, 1.85], [21, 1.85]],
    bike: false,
    color: 0xe58c42
  },
  {
    points: [[-4, 0], [0, 0], [4, 0], [8, 0], [12, 0]],
    bike: true,
    color: 0x42a66c
  },
  {
    points: [[21, -1.85], [16, -1.85], [12, -1.85], [8, -1.85], [4, -1.85], [0, -1.85], [-4, -1.85], [-8, -1.85], [-12, -1.85], [-16, -1.85], [-21, -1.85]],
    bike: false,
    color: 0xb16ac1
  },
  {
    points: [[-17, 1], [-15, 2], [-13, 1], [-15, 0]],
    bike: false,
    color: 0xe6b33c
  }
];

paths.forEach((data) => {
  const model = createPerson(data.color, data.bike);

  model.group.position.set(
    data.points[0][0],
    platformY + (data.bike ? 0 : 0.07),
    data.points[0][1]
  );

  scene3D.add(model.group);

  characters.push({
    object: model.group,
    model: model,
    points: data.points,
    target: 1,
    speed: data.bike ? 2.5 : 1.1,
    phase: Math.random() * Math.PI * 2,
    moving: true
  });
});
}

/* ============================================= */
// 人物動畫
/* ============================================= */

function updateCharacters(delta) {
characters.forEach((character) => {
  const target = character.points[character.target];
  const current = character.object.position;

  const dx = target[0] - current.x;
  const dz = target[1] - current.z;

  const distance = Math.sqrt(dx * dx + dz * dz);
  character.moving = distance > 0.15;

  if (character.moving) {
    const step = Math.min(character.speed * delta, distance);

    current.x += dx / distance * step;
    current.z += dz / distance * step;

    const targetRotation = Math.atan2(dx, dz);
    let angleDifference = targetRotation - character.object.rotation.y;

    angleDifference = Math.atan2(
      Math.sin(angleDifference),
      Math.cos(angleDifference)
    );

    character.object.rotation.y +=
      angleDifference * Math.min(delta * 8, 1);

    character.phase += delta * (
      character.model.bicycle ? 11 : 9
    );

  } else {
    character.target =
      (character.target + 1) % character.points.length;
  }

  const swing = character.moving
    ? Math.sin(character.phase) * 0.55
    : 0;

  const model = character.model;

  if (model.bicycle) {
    model.leftLeg.rotation.x = swing * 0.8;
    model.rightLeg.rotation.x = -swing * 0.8;

    model.leftArm.rotation.x = -0.15;
    model.rightArm.rotation.x = -0.15;

    model.wheels.forEach((wheel) => {
      wheel.rotation.z += character.moving
        ? delta * character.speed / 0.48
        : 0;
    });

    model.body.rotation.x =
      0.04 + Math.abs(swing) * 0.035;

    model.body.position.y =
      Math.abs(swing) * 0.025;

  } else {
    model.leftArm.rotation.x = swing;
    model.rightArm.rotation.x = -swing;

    model.leftLeg.rotation.x = -swing;
    model.rightLeg.rotation.x = swing;

    model.body.position.y = Math.abs(swing) * 0.06;

    model.body.rotation.z =
      Math.sin(character.phase * 2) * 0.025;
  }
});
}

/* ============================================= */
// 攝影機與渲染
/* ============================================= */

function updateCameraZoom() {
const horizontalDistance =
  viewSize * Math.cos(cameraPitch);

const cameraX =
  horizontalDistance * Math.sin(cameraYaw);

const cameraY =
  viewSize * Math.sin(cameraPitch);

const cameraZ =
  horizontalDistance * Math.cos(cameraYaw);

camera3D.position.set(cameraX, cameraY, cameraZ);
camera3D.lookAt(0, 0, 0);
}

function updateScene() {
const delta = Math.min(clock3D.getDelta(), 0.05);

updateCharacters(delta);
renderer3D.render(scene3D, camera3D);
}

function resizeScene() {
camera3D.aspect =
  window.innerWidth / window.innerHeight;

camera3D.updateProjectionMatrix();

renderer3D.setSize(
  window.innerWidth,
  window.innerHeight
);
}
