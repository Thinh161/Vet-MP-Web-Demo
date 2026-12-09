import { Alert, AlertButton, AlertOptions, Platform } from 'react-native';

const getMessage = (title: string, message?: string) => (message ? `${title}\n\n${message}` : title);

export const showPlatformAlert = (
  title: string,
  message?: string,
  buttons?: AlertButton[],
  options?: AlertOptions
) => {
  if (Platform.OS !== 'web') {
    Alert.alert(title, message, buttons, options);
    return;
  }

  const cancelButton = buttons?.find((button) => button.style === 'cancel');
  const actionButton = buttons?.filter((button) => button.style !== 'cancel').at(-1);

  if (!buttons || buttons.length <= 1) {
    window.alert(getMessage(title, message));
    actionButton?.onPress?.();
    return;
  }

  const confirmed = window.confirm(getMessage(title, message));

  if (confirmed) {
    actionButton?.onPress?.();
    return;
  }

  cancelButton?.onPress?.();
};
