// rig-data의 레이어 정보로 파츠 DOM을 조립한다.

export function createRig(rig, variant) {
  const box = document.createElement('div');
  box.className = `rig-box rig-box--${variant}`;
  box.style.setProperty('--rig-width', `${rig.width}px`);
  box.style.setProperty('--rig-height', `${rig.height}px`);

  const root = document.createElement('div');
  root.className = 'rig';
  root.append(...rig.layers.map(createLayer));

  box.append(root);
  return box;
}

function createLayer(layer) {
  const el = document.createElement('div');
  el.className = 'rig__layer';

  if (layer.anim) el.classList.add(`anim-${layer.anim}`);
  if (layer.origin) el.style.transformOrigin = layer.origin;

  if (layer.children) {
    el.classList.add('rig__layer--group');
    el.append(...layer.children.map(createLayer));
    return el;
  }

  Object.assign(el.style, {
    left: `${layer.x}px`,
    top: `${layer.y}px`,
    width: `${layer.w}px`,
    height: `${layer.h}px`,
  });

  const img = document.createElement('img');
  img.src = layer.src;
  img.alt = '';
  img.draggable = false;
  el.append(img);

  return el;
}
