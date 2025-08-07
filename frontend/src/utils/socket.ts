import io from 'socket.io-client';
import { addNotification } from '../store/slices/notificationSlice';

let socket: SocketIOClient.Socket | null = null;

export const connectSocket = (userId: string, dispatch: React.Dispatch<any>) => {
  if (!socket) {
    socket = io('http://localhost:8080/ws', {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
      socket?.emit('subscribe', userId);
    });

    socket.on('notification', (notification: any) => {
      dispatch(addNotification(notification));
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const emitAction = (action: string, data: any) => {
  if (socket) {
    socket.emit(action, data);
  }
};
