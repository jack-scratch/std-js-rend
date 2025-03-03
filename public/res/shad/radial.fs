precision mediump float;

float dist(vec2 p0, vec2 pf){
	return sqrt((pf.x-p0.x)*(pf.x-p0.x)+(pf.y-p0.y)*(pf.y-p0.y));
}

vec3 iResolution = vec3(800, 600, 0);
vec4 iMouse = vec4(800, 600, 0, 0);

void main() {
	float d = dist(iResolution.xy * 0.5, gl_FragCoord.xy) * (sin(0.0) + 1.5) * 0.003;

	gl_FragColor = vec4(vec3(0.0, 1.0, d), 1.0);
}
