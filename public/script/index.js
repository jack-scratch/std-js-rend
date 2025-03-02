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

	const vtc = [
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

	const idc = [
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

	scn.push(new Mesh(vtc, idc, "obj", "y", [0.0, 1.0, 0.0]));

	const vtcRug = [
		-1.0, 0.0, -5.0,
		-1.0, 0.0, 5.0,
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0
	];

	const idcRug = [
		0, 1, 2,
		2, 1, 3
	];

	scn.push(new Mesh(vtcRug, idcRug, "obj", "stripe"));

	const vtcWall = [
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0,
		1.0, 5.0, -5.0,
		1.0, 5.0, 5.0
	];

	const idcWall = [
		0, 1, 2,
		2, 1, 3
	];

	scn.push(new Mesh(vtcWall, idcWall, "obj", "y"));

	let draw = () => {
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

		for (let obj of scn) {
			obj.draw();
		}

		requestAnimationFrame(draw);
	};
	requestAnimationFrame(draw);
});
