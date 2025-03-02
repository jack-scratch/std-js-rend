class Mesh {
	vbo;
	ibo;

	prog;

	constructor(vtc, idc) {
		this.idc = idc;

		this.vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtc), gl.STATIC_DRAW);

		this.ibo = gl.createBuffer();
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idc), gl.STATIC_DRAW);

		const shadVtx = gl.createShader(gl.VERTEX_SHADER);
		const shadFrag = gl.createShader(gl.FRAGMENT_SHADER);

		gl.shaderSource(shadVtx, shadVtxText);
		gl.shaderSource(shadFrag, shadFragText);

		gl.compileShader(shadVtx);
		if (!gl.getShaderParameter(shadVtx, gl.COMPILE_STATUS)) {
			console.error('ERROR compiling vertex shader!', gl.getShaderInfoLog(shadVtx));

			return;
		}

		gl.compileShader(shadFrag);
		if (!gl.getShaderParameter(shadFrag, gl.COMPILE_STATUS)) {
			console.error('ERROR compiling fragment shader!', gl.getShaderInfoLog(shadFrag));

			return;
		}

		this.prog = gl.createProgram();

		gl.attachShader(this.prog, shadVtx);
		gl.attachShader(this.prog, shadFrag);
		gl.linkProgram(this.prog);
		if (!gl.getProgramParameter(this.prog, gl.LINK_STATUS)) {
			console.error('ERROR linking program!', gl.getProgramInfoLog(this.prog));

			return;
		}

		gl.validateProgram(this.prog);
		if (!gl.getProgramParameter(this.prog, gl.VALIDATE_STATUS)) {
			console.error('ERROR validating program!', gl.getProgramInfoLog(this.prog));

			return;
		}

		let attrLoc = gl.getAttribLocation(this.prog, 'pos');

		let colorAttribLocation = gl.getAttribLocation(this.prog, 'col');
		gl.vertexAttribPointer(attrLoc, 3, gl.FLOAT, gl.FALSE, 3 * Float32Array.BYTES_PER_ELEMENT, 0);
		gl.vertexAttribPointer(colorAttribLocation, 3, gl.FLOAT, gl.FALSE, 6 * Float32Array.BYTES_PER_ELEMENT, 3 * Float32Array.BYTES_PER_ELEMENT);

		gl.enableVertexAttribArray(attrLoc);
		gl.enableVertexAttribArray(colorAttribLocation);

		gl.useProgram(this.prog);

		this.uniWorld = gl.getUniformLocation(this.prog, 'world');
		this.uniView = gl.getUniformLocation(this.prog, 'view');
		this.uniProj = gl.getUniformLocation(this.prog, 'proj');

		this.world = new Float32Array(16);
		this.view = new Float32Array(16);
		this.proj = new Float32Array(16);

		mat4.identity(this.world);
		mat4.lookAt(this.view, [0, 0, -8], [0, 0, 0], [0, 1, 0]);
		mat4.perspective(this.proj, glMatrix.toRadian(45), canvas.clientWidth / canvas.clientHeight, 0.1, 1000.0);

		gl.uniformMatrix4fv(this.uniWorld, gl.FALSE, this.world);
		gl.uniformMatrix4fv(this.uniView, gl.FALSE, this.view);
		gl.uniformMatrix4fv(this.uniProj, gl.FALSE, this.proj);
	}

	draw() {
		gl.useProgram(this.prog);

		gl.uniformMatrix4fv(this.uniWorld, gl.FALSE, this.world);

		gl.drawElements(gl.TRIANGLES, this.idc.length, gl.UNSIGNED_SHORT, 0);
	}
}

const shadVtxText = [
'precision mediump float;',
'',
'varying vec3 _pos;',
'attribute vec3 pos;',
'attribute vec3 col;',
'',
'uniform mat4 world;',
'uniform mat4 view;',
'uniform mat4 proj;',
'',
'void main()',
'{',
'  _pos = pos;',
'  gl_Position = proj * view * world * vec4(pos, 1.0);',
'}'
].join('\n');

const shadFragText = [
'precision mediump float;',
'varying vec3 _pos;',
'',
'void main()',
'{',
'  gl_FragColor = vec4(_pos, 1.0);',
'}'
].join('\n');

document.addEventListener("DOMContentLoaded", async function() {
	window.canvas = document.getElementById('disp');

	window.gl = canvas.getContext('webgl');

	if (!gl) {
		console.log('WebGL not supported, falling back on experimental-webgl');
		gl = canvas.getContext('experimental-webgl');
	}

	if (!gl) {
		alert('Your browser does not support WebGL');
	}

	gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
	gl.enable(gl.DEPTH_TEST);
	gl.enable(gl.CULL_FACE);
	gl.frontFace(gl.CCW);
	gl.cullFace(gl.BACK);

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

	let obj = new Mesh(vtc, idc);

	let xRotationMatrix = new Float32Array(16);
	let yRotationMatrix = new Float32Array(16);

	let identityMatrix = new Float32Array(16);
	mat4.identity(identityMatrix);
	let angle = 0;
	let loop = function () {
		angle = performance.now() / 1000 / 6 * 2 * Math.PI;
		mat4.rotate(yRotationMatrix, identityMatrix, angle, [0, 1, 0]);
		mat4.rotate(xRotationMatrix, identityMatrix, angle / 4, [1, 0, 0]);
		mat4.mul(obj.world, yRotationMatrix, xRotationMatrix);

		obj.draw();

		requestAnimationFrame(loop);
	};
	requestAnimationFrame(loop);
});
