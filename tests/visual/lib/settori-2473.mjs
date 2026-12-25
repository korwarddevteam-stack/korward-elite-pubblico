/* [giro 2473] dove siede chi: posti occupati per tribuna e meta' campo, [casa, ospiti]. Legge le istanze disegnate. */
export const settori2473 = p => p.evaluate(() => { const T = window.__CPM3D, Q = {}, v = new THREE.Vector3(), m = new THREE.Matrix4(); T.scene.updateMatrixWorld(true);
  T.scene.traverse(o => { if (!o.isInstancedMesh || o.name !== 'folla129') return; const B = o.geometry.attributes.iB; if (!B) return;
    for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld); const L = Math.abs(v.x) < 46 && Math.abs(v.z) > 33; const k = (L ? (v.z > 0 ? 'tribuna z+' : 'tribuna z-') : 'curva') + (v.x > 0 ? ' x+' : ' x-'); (Q[k] = Q[k] || [0, 0])[B.getX(i) > 0.5 ? 0 : 1]++; } }); return Q; });
