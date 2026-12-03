export default {
  async fetch(request, env) {
    // File HTML/CSS/JS statis disajikan dari folder public.
    return env.ASSETS.fetch(request);
  },
};
