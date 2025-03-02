class Mesh {
	_vbo;
	_ibo;

	_noIdc;

	prog;

	constructor(vtc, idc, nameVtx, nameFrag, loc = [0.0, 0.0, 0.0], rot = [0.0, 0.0, 0.0]) {
		this._noIdc = idc.length;

		this._vao = gl.createVertexArray();
		gl.bindVertexArray(this._vao);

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

		this.uniModel = gl.getUniformLocation(this.prog.id, 'model');
		this.uniView = gl.getUniformLocation(this.prog.id, 'view');
		this.uniProj = gl.getUniformLocation(this.prog.id, 'proj');

		this.model = new Float32Array(16);
		this.view = new Float32Array(16);
		this.proj = new Float32Array(16);

		mat4.identity(this.model);

		mat4.translate(this.model, this.model, loc)
		
		for (let i = 0; i < 3; i++) {
			let vec = [0, 0, 0];
			vec[i] = 1;

			mat4.rotate(this.model, this.model, rot[i], vec);
		}

		mat4.lookAt(this.view, [-10, 10, -10], [0, 0, 0], [0, 1, 0]);
		mat4.perspective(this.proj, glMatrix.toRadian(45), canvas.clientWidth / canvas.clientHeight, 0.1, 1000.0);

		gl.uniformMatrix4fv(this.uniModel, gl.FALSE, this.model);
		gl.uniformMatrix4fv(this.uniView, gl.FALSE, this.view);
		gl.uniformMatrix4fv(this.uniProj, gl.FALSE, this.proj);

		gl.useProgram(null);
		gl.bindVertexArray(null);
	}

	draw() {
		gl.bindVertexArray(this._vao);
		gl.useProgram(this.prog.id);

		gl.drawElements(gl.TRIANGLES, this._noIdc, gl.UNSIGNED_SHORT, 0);

		gl.useProgram(null);
		gl.bindVertexArray(null);
	}
}
