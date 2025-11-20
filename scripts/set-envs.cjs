const { writeFileSync, mkdirSync, existsSync } = require('fs');

const Joi = require('joi');

const dotenv = require("dotenv");

if (existsSync('.env')) {
  dotenv.config();
}

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';

const envVarsSchema = Joi.object({
    REDIS_SIMULATION_CHANNEL: Joi.string().required(),
    REDIS_SIMULATION_NAMESPACE: Joi.string().required(),
    REDIS_SIMULATION_EVENT: Joi.string().required(),
    GATEWAY_URL: Joi.string().required(),
}).unknown();

const { error } = envVarsSchema.validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

const envFileContent = `
export const environment = {
  REDIS_SIMULATION_CHANNEL: "${process.env.REDIS_SIMULATION_CHANNEL}",
  REDIS_SIMULATION_NAMESPACE: "${process.env.REDIS_SIMULATION_NAMESPACE}",
  REDIS_SIMULATION_EVENT: "${process.env.REDIS_SIMULATION_EVENT}",
  GATEWAY_URL: "${process.env.GATEWAY_URL}"
};
`;

mkdirSync('./src/environments', { recursive: true });

writeFileSync(targetPath, envFileContent);
writeFileSync(targetPathDev, envFileContent);
