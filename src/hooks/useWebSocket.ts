import getEnvVar from "../utils/GetEnvironment";

const useWebSocket = () => {
    const ws = new WebSocket(`${getEnvVar("VITE_API_URL_WS")}`);
    return ws;
}

export default useWebSocket;