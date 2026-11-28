import next from "eslint-config-next";
const config = [...next, { ignores: [".research/**", ".next/**", ".next-qa/**", ".scratch/**", "node_modules/**"] }];
export default config;
