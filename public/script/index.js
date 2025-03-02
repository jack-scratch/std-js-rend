const idcPlane = [
	0, 1, 2,
	2, 1, 3
];

const idcCube = [
	0, 1, 2,
	0, 2, 3,

	5, 4, 6,
	6, 4, 7,

	8, 9, 10,
	8, 10, 11,

	13, 12, 14,
	15, 14, 12,

	16, 17, 18,
	16, 18, 19,

	21, 20, 22,
	22, 20, 23
];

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

	const vtcCube = [
		-1.0, 1.0, -1.0,
		-1.0, 1.0, 1.0,
		1.0, 1.0, 1.0,
		1.0, 1.0, -1.0,

		-1.0, 1.0, 1.0,
		-1.0, -1.0, 1.0,
		-1.0, -1.0, -1.0,
		-1.0, 1.0, -1.0,

		1.0, 1.0, 1.0,
		1.0, -1.0, 1.0,
		1.0, -1.0, -1.0,
		1.0, 1.0, -1.0,

		1.0, 1.0, 1.0,
		1.0, -1.0, 1.0,
		-1.0, -1.0, 1.0,
		-1.0, 1.0, 1.0,

		1.0, 1.0, -1.0,
		1.0, -1.0, -1.0,
		-1.0, -1.0, -1.0,
		-1.0, 1.0, -1.0,

		-1.0, -1.0, -1.0,
		-1.0, -1.0, 1.0,
		1.0, -1.0, 1.0,
		1.0, -1.0, -1.0
	];

	scn.push(new Mesh(vtcCube, idcCube, "obj", "y", [0.0, 1.0, 0.0]));

	const vtcRug = [
		-1.0, 0.0, -5.0,
		-1.0, 0.0, 5.0,
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0
	];

	scn.push(new Mesh(vtcRug, idcPlane, "obj", "stripe"));

	const vtcWall = [
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0,
		1.0, 5.0, -5.0,
		1.0, 5.0, 5.0
	];

	scn.push(new Mesh(vtcWall, idcPlane, "obj", "y"));

	const scale = 4;
	const vtcTv = [
		0.0, 0.0 / scale, -10.8 / scale,
		0.0, 0.0 / scale, 10.8 / scale,
		0.0, 7.2 / scale, -10.8 / scale,
		0.0, 7.2 / scale, 10.8 / scale
	];

	let tv = new Mesh(vtcTv, idcPlane, "obj", "pulse", [0.2, 2, -2]);

	gl.useProgram(tv.prog.id);

	let uniT = gl.getUniformLocation(tv.prog.id, 't');

	gl.useProgram(null);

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

	let shelf = new Mesh(vtcShelf, idcCube, "obj", "pulse", [1.0 - shelfDepth, 3.0, 2.0]);

	scn.push(shelf);

	let t = 0;
	let draw = () => {
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

		gl.useProgram(tv.prog.id);

		gl.uniform1f(uniT, t);

		gl.useProgram(null);

		for (let obj of scn) {
			obj.draw();
		}

		requestAnimationFrame(draw);

		t++;
	};
	requestAnimationFrame(draw);
});
