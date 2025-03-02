class Prog {
	id;

	constructor(nameVtx, nameFrag) {
		const shadVtx = gl.createShader(gl.VERTEX_SHADER);
		const shadFrag = gl.createShader(gl.FRAGMENT_SHADER);

		const shadVtxText = Fs.rd(`public/res/shad/${nameVtx}.vs`);
		gl.shaderSource(shadVtx, shadVtxText);

		const shadFragText = Fs.rd(`public/res/shad/${nameFrag}.fs`);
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

		this.id = gl.createProgram();

		gl.attachShader(this.id, shadVtx);
		gl.attachShader(this.id, shadFrag);
		gl.linkProgram(this.id);
		if (!gl.getProgramParameter(this.id, gl.LINK_STATUS)) {
			console.error('ERROR linking program!', gl.getProgramInfoLog(this.id));

			return;
		}

		gl.validateProgram(this.id);
		if (!gl.getProgramParameter(this.id, gl.VALIDATE_STATUS)) {
			console.error('ERROR validating program!', gl.getProgramInfoLog(this.id));

			return;
		}
	}
}

class Mesh {
	_vbo;
	_ibo;

	_noIdc;

	prog;

	constructor(vtc, idc, nameVtx, nameFrag) {
		this._noIdc = idc.length;

		this._vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this._vbo);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtc), gl.STATIC_DRAW);

		this._ibo = gl.createBuffer();
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._ibo);
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idc), gl.STATIC_DRAW);

		this.prog = new Prog(nameVtx, nameFrag);

		let attrLoc = gl.getAttribLocation(this.prog.id, 'pos');

		gl.vertexAttribPointer(attrLoc, 3, gl.FLOAT, gl.FALSE, 3 * Float32Array.BYTES_PER_ELEMENT, 0);

		gl.enableVertexAttribArray(attrLoc);

		gl.useProgram(this.prog.id);

		this.uniModel = gl.getUniformLocation(this.prog.id, 'world');
		this.uniView = gl.getUniformLocation(this.prog.id, 'view');
		this.uniProj = gl.getUniformLocation(this.prog.id, 'proj');

		this.model = new Float32Array(16);
		this.view = new Float32Array(16);
		this.proj = new Float32Array(16);

		mat4.identity(this.model);
		mat4.lookAt(this.view, [-10, 10, -10], [0, 0, 0], [0, 1, 0]);
		mat4.perspective(this.proj, glMatrix.toRadian(45), canvas.clientWidth / canvas.clientHeight, 0.1, 1000.0);

		gl.uniformMatrix4fv(this.uniModel, gl.FALSE, this.model);
		gl.uniformMatrix4fv(this.uniView, gl.FALSE, this.view);
		gl.uniformMatrix4fv(this.uniProj, gl.FALSE, this.proj);
	}

	draw() {
		gl.useProgram(this.prog.id);

		gl.uniformMatrix4fv(this.uniModel, gl.FALSE, this.model);

		gl.drawElements(gl.TRIANGLES, this._noIdc, gl.UNSIGNED_SHORT, 0);
	}
}
