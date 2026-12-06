export const ROBOT_HOST = process.env.REACT_APP_ROBOT_HOST || window.location.hostname;
export const ROSBRIDGE_URL = `ws://${ROBOT_HOST}:9090`;
