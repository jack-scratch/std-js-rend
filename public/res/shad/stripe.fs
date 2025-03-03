precision mediump float;

varying vec3 _pos;

uniform float freq;

void main() {
  gl_FragColor = vec4(vec3(0.0, 1.0, sin(_pos.z * freq)), 1.0);
}
