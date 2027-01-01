import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: ["**/build/**", "**/dist/**", "**/.next/**", "**/node_modules/**"],
  },
  ...nextCoreWebVitals,
];

export default eslintConfig;
