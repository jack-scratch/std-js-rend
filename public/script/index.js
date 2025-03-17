var t = 0;

var camScale = 5;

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

	let lvng_room = [];

	let rug = new Rug(5.0, "stripe", [-(4.0 + 0.2), 0.0]);

	rug.prog.use();

	let uniFreq = gl.getUniformLocation(rug.prog.id, 'freq');
	gl.uniform1f(uniFreq, 3);

	rug.prog.unUse();

	lvng_room.push(rug);

	lvng_room.push(new Obj([
		1.0, 0.0, -5.0,
		1.0, 0.0, 5.0,
		1.0, 5.0, -5.0,
		1.0, 5.0, 5.0
	], idcPlane, "obj", "y"));

	const scale = 4;
	let tv = new Obj([
		0.0, 0.0 / scale, -10.8 / scale,
		0.0, 0.0 / scale, 10.8 / scale,
		0.0, 7.2 / scale, -10.8 / scale,
		0.0, 7.2 / scale, 10.8 / scale
	], idcPlane, "obj", "pulse", [0.2, 2, -2]);

	tv.prog.use();

	let uniT = gl.getUniformLocation(tv.prog.id, 't');

	tv.prog.unUse();

	lvng_room.push(tv);

	const shelfDepth = 0.4;
	let shelf = new Shelf(3.0, [1.0 - shelfDepth, 3.0, 2.0]);

	lvng_room.push(shelf);

	lvng_room.push(new Obj([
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
	], idcCube, "obj", "y", [0.1, 4.0, 3.0]));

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

	lvng_room.push(new Obj([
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
	], idcCube, "obj", "y", [-2.0, 1.0, 1.0]));

	lvng_room.push(new Obj(vtcLeg, idcCube, "obj", "y", [-((1.0 + 2.0) - (Layout.center(0.1 * 2))), 0.0, 1.0 + -[4.0 - (Layout.center(0.1 * 2))]]));
	lvng_room.push(new Obj(vtcLeg, idcCube, "obj", "y", [-((1.0 + 2.0) - (Layout.center(0.1 * 2))), 0.0, 1.0 + 4.0 - (Layout.center(0.1 * 2))]));
	lvng_room.push(new Obj(vtcLeg, idcCube, "obj", "y", [-1.0 - (Layout.center(0.1 * 2)), 0.0, 1.0 + -(4.0 - (Layout.center(0.1 * 2)))]));
	lvng_room.push(new Obj(vtcLeg, idcCube, "obj", "y", [-1.0 - (Layout.center(0.1 * 2)), 0.0, 1.0 + (4.0 - (Layout.center(0.1 * 2)))]));

	scn = lvng_room;

	let bed_room = [];

	bed_room.push(new Obj([
		-1.0, 0.2, -2.0,
		-1.0, 0.2, 2.0,
		1.0, 0.2, 2.0,
		1.0, 0.2, -2.0,

		-1.0, 0.2, 2.0,
		-1.0, -0.2, 2.0,
		-1.0, -0.2, -2.0,
		-1.0, 0.2, -2.0,

		1.0, 0.2, 2.0,
		1.0, -0.2, 2.0,
		1.0, -0.2, -2.0,
		1.0, 0.2, -2.0,

		1.0, 0.2, 2.0,
		1.0, -0.2, 2.0,
		-1.0, -0.2, 2.0,
		-1.0, 0.2, 2.0,

		1.0, 0.2, -2.0,
		1.0, -0.2, -2.0,
		-1.0, -0.2, -2.0,
		-1.0, 0.2, -2.0,

		-1.0, -0.2, -2.0,
		-1.0, -0.2, 2.0,
		1.0, -0.2, 2.0,
		1.0, -0.2, -2.0
	], idcCube, "obj", "y", [-2.0, 2.0, 1.0]));

	const vtcLegDesk = [
		-0.1, 2.0, -0.1,
		-0.1, 2.0, 0.1,
		0.1, 2.0, 0.1,
		0.1, 2.0, -0.1,

		-0.1, 2.0, 0.1,
		-0.1, 0.0, 0.1,
		-0.1, 0.0, -0.1,
		-0.1, 2.0, -0.1,

		0.1, 2.0, 0.1,
		0.1, 0.0, 0.1,
		0.1, 0.0, -0.1,
		0.1, 2.0, -0.1,

		0.1, 2.0, 0.1,
		0.1, 0.0, 0.1,
		-0.1, 0.0, 0.1,
		-0.1, 2.0, 0.1,

		0.1, 2.0, -0.1,
		0.1, 0.0, -0.1,
		-0.1, 0.0, -0.1,
		-0.1, 2.0, -0.1,

		-0.1, 0.0, -0.1,
		-0.1, 0.0, 0.1,
		0.1, 0.0, 0.1,
		0.1, 0.0, -0.1
	];

	bed_room.push(new Obj(vtcLegDesk, idcCube, "obj", "y", [-1.5 - (Layout.center(0.1 * 2)), 0.0, 1.0 + -(2.0 - (Layout.center(0.1 * 2)))]));
	bed_room.push(new Obj(vtcLegDesk, idcCube, "obj", "y", [-1.5 - (Layout.center(0.1 * 2)), 0.0, 1.0 + (2.0 - (Layout.center(0.1 * 2)))]));

	let draw = () => {
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

		tv.prog.use();

		gl.uniform1f(uniT, t);

		tv.prog.unUse();

		for (let obj of bed_room) {
			obj.draw();
		}

		requestAnimationFrame(draw);

		t++;
	};
	requestAnimationFrame(draw);
});
