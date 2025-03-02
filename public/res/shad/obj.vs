precision mediump float;

attribute vec3 pos;
varying vec3 _pos;

uniform mat4 world;
uniform mat4 view;
uniform mat4 proj;

void main() {
  gl_Position = proj * view * world * vec4(pos, 1.0);
	_pos = pos;
}
