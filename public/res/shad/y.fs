precision mediump float;

varying vec3 _pos;

void main() {
  gl_FragColor = vec4(vec3(0.0, 0.0, _pos.y), 1.0);
}
