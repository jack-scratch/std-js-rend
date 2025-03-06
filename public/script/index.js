var t = 0;

var scn = [];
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

	let rug = new Rug(5.0, "stripe", [-0.2, 0.0]);

	rug.prog.use();

	let uniFreq = gl.getUniformLocation(rug.prog.id, 'freq');
	gl.uniform1f(uniFreq, 3);

	rug.prog.unUse();

	scn.push(rug);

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
	let shelf = new Shelf(3.0, [1.0 - shelfDepth, 3.0, 2.0]);

	scn.push(shelf);

	const vtcLight = [
		-0.1, 0.2, -0.4,
		-0.1, 0.2, 0.4,
		0.1, 0.2, 0.4,
		0.1, 0.2, -0.4,

		-0.1, 0.2, 0.4,
		-0.1, -0.2, 0.4,
		-0.1, -0.2, -0.4,
		-0.1, 0.2, -0.4,

		0.1, 0.2, 0.4,
		0.1, -0.2, 0.4,
		0.1, -0.2, -0.4,
		0.1, 0.2, -0.4,

		0.1, 0.2, 0.4,
		0.1, -0.2, 0.4,
		-0.1, -0.2, 0.4,
		-0.1, 0.2, 0.4,

		0.1, 0.2, -0.4,
		0.1, -0.2, -0.4,
		-0.1, -0.2, -0.4,
		-0.1, 0.2, -0.4,

		-0.1, -0.2, -0.4,
		-0.1, -0.2, 0.4,
		0.1, -0.2, 0.4,
		0.1, -0.2, -0.4
	];

	scn.push(new Obj(vtcLight, idcCube, "obj", "y", [0.1, 4.0, 3.0]));

	const vtcTable = [
		-1.0, 0.2, -4.0,
		-1.0, 0.2, 4.0,
		1.0, 0.2, 4.0,
		1.0, 0.2, -4.0,

		-1.0, 0.2, 4.0,
		-1.0, -0.2, 4.0,
		-1.0, -0.2, -4.0,
		-1.0, 0.2, -4.0,

		1.0, 0.2, 4.0,
		1.0, -0.2, 4.0,
		1.0, -0.2, -4.0,
		1.0, 0.2, -4.0,

		1.0, 0.2, 4.0,
		1.0, -0.2, 4.0,
		-1.0, -0.2, 4.0,
		-1.0, 0.2, 4.0,

		1.0, 0.2, -4.0,
		1.0, -0.2, -4.0,
		-1.0, -0.2, -4.0,
		-1.0, 0.2, -4.0,

		-1.0, -0.2, -4.0,
		-1.0, -0.2, 4.0,
		1.0, -0.2, 4.0,
		1.0, -0.2, -4.0
	];

	const vtcLeg = [
		-0.1, 1.0, -0.1,
		-0.1, 1.0, 0.1,
		0.1, 1.0, 0.1,
		0.1, 1.0, -0.1,

		-0.1, 1.0, 0.1,
		-0.1, 0.0, 0.1,
		-0.1, 0.0, -0.1,
		-0.1, 1.0, -0.1,

		0.1, 1.0, 0.1,
		0.1, 0.0, 0.1,
		0.1, 0.0, -0.1,
		0.1, 1.0, -0.1,

		0.1, 1.0, 0.1,
		0.1, 0.0, 0.1,
		-0.1, 0.0, 0.1,
		-0.1, 1.0, 0.1,

		0.1, 1.0, -0.1,
		0.1, 0.0, -0.1,
		-0.1, 0.0, -0.1,
		-0.1, 1.0, -0.1,

		-0.1, 0.0, -0.1,
		-0.1, 0.0, 0.1,
		0.1, 0.0, 0.1,
		0.1, 0.0, -0.1
	];

	scn.push(new Obj(vtcTable, idcCube, "obj", "y", [0.0, 1.0, 1.0]));

	scn.push(new Obj(vtcLeg, idcCube, "obj", "y", [-(1.0 - (Layout.center(0.1 * 2))), 0.0, 1.0 + -[4.0 - (Layout.center(0.1 * 2))]]));
	scn.push(new Obj(vtcLeg, idcCube, "obj", "y", [-(1.0 - (Layout.center(0.1 * 2))), 0.0, 1.0 + 4.0 - (Layout.center(0.1 * 2))]));
	scn.push(new Obj(vtcLeg, idcCube, "obj", "y", [1.0 - (Layout.center(0.1 * 2)), 0.0, 1.0 + -(4.0 - (Layout.center(0.1 * 2)))]));
	scn.push(new Obj(vtcLeg, idcCube, "obj", "y", [1.0 - (Layout.center(0.1 * 2)), 0.0, 1.0 + (4.0 - (Layout.center(0.1 * 2)))]));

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
