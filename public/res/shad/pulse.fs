precision mediump float;

varying vec3 _pos;

uniform float t;

void main() {
  gl_FragColor = vec4(vec3(0.0, 1.0, _pos.y + sin(t / 30.0)), 1.0);
}
