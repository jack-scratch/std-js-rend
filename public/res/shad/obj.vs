precision mediump float;

varying vec3 _pos;
attribute vec3 pos;

uniform mat4 world;
uniform mat4 view;
uniform mat4 proj;

void main() {
  _pos = pos;
  gl_Position = proj * view * world * vec4(pos, 1.0);
}
