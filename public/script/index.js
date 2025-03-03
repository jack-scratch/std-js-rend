document.addEventListener("DOMContentLoaded", async function() {
	window.canvas = document.getElementById('disp');

	window.gl = canvas.getContext('webgl2');

	if (!gl) {
		console.log('WebGL not supported, falling back on experimental-webgl');
		gl = canvas.getContext('experimental-webgl');
	}

	if (!gl) {
		alert('Your browser does not support WebGL');
	}

	gl.enable(gl.DEPTH_TEST);
	gl.enable(gl.CULL_FACE);
	gl.frontFace(gl.CCW);
	gl.cullFace(gl.BACK);

	let scn = [];

	const vtcRug = [
		-1.0, 0.0, -5.0,
		-1.0, 0.0, 5.0,
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0
	];

	scn.push(new Obj(vtcRug, idcPlane, "obj", "stripe"));

	const vtcWall = [
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0,
		1.0, 5.0, -5.0,
		1.0, 5.0, 5.0
	];

	scn.push(new Obj(vtcWall, idcPlane, "obj", "y"));

	const scale = 4;
	const vtcTv = [
		0.0, 0.0 / scale, -10.8 / scale,
		0.0, 0.0 / scale, 10.8 / scale,
		0.0, 7.2 / scale, -10.8 / scale,
		0.0, 7.2 / scale, 10.8 / scale
	];

	let tv = new Obj(vtcTv, idcPlane, "obj", "pulse", [0.2, 2, -2]);

	tv.prog.use();

	let uniT = gl.getUniformLocation(tv.prog.id, 't');

	tv.prog.unUse();

	scn.push(tv);

	const shelfDepth = 0.4;

	const vtcShelf = [
		-shelfDepth, 0.1, -1.0,
		-shelfDepth, 0.1, 1.0,
		shelfDepth, 0.1, 1.0,
		shelfDepth, 0.1, -1.0,

		-shelfDepth, 0.1, 1.0,
		-shelfDepth, -0.1, 1.0,
		-shelfDepth, -0.1, -1.0,
		-shelfDepth, 0.1, -1.0,

		shelfDepth, 0.1, 1.0,
		shelfDepth, -0.1, 1.0,
		shelfDepth, -0.1, -1.0,
		shelfDepth, 0.1, -1.0,

		shelfDepth, 0.1, 1.0,
		shelfDepth, -0.1, 1.0,
		-shelfDepth, -0.1, 1.0,
		-shelfDepth, 0.1, 1.0,

		shelfDepth, 0.1, -1.0,
		shelfDepth, -0.1, -1.0,
		-shelfDepth, -0.1, -1.0,
		-shelfDepth, 0.1, -1.0,

		-shelfDepth, -0.1, -1.0,
		-shelfDepth, -0.1, 1.0,
		shelfDepth, -0.1, 1.0,
		shelfDepth, -0.1, -1.0
	];

	let shelf = new Obj(vtcShelf, idcCube, "obj", "pulse", [1.0 - shelfDepth, 3.0, 2.0]);

	scn.push(shelf);

	let t = 0;
	let draw = () => {
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

		tv.prog.use();

		gl.uniform1f(uniT, t);

		tv.prog.unUse();

		for (let obj of scn) {
			obj.draw();
		}

		requestAnimationFrame(draw);

		t++;
	};
	requestAnimationFrame(draw);
});
