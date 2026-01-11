import Toast from 'react-native-toast-message';

export class FeedbackService {
  static success(title: string, message?: string) {
    Toast.show({
      type: 'success',
      text1: title,
      text2: message,
      position: 'top',
    });
  }

  static error(title: string, message: string = 'Please try again later.') {
    Toast.show({
      type: 'error',
      text1: title,
      text2: message,
      position: 'top',
    });
  }

  static info(title: string, message?: string) {
    Toast.show({
      type: 'info',
      text1: title,
      text2: message,
      position: 'top',
    });
  }
}
