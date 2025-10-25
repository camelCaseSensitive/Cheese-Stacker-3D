precision highp float;

varying vec2 uv;
varying vec4 vVertexColor;

void main() {
  // Tell WebGL what color to make the pixel
  
  float i = floor(uv.x * 10.0) + floor((uv.y * 10.0));
  
  gl_FragColor = vec4(
    vec3( i - 2.0 * floor(i/2.0)) * 2.0,
    1.);
}