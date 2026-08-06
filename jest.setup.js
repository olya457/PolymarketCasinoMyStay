jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native/Libraries/Components/View/View').default;
  return {
    GestureHandlerRootView: View,
  };
});

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

jest.mock('react-native-webview', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {
    WebView: props => React.createElement(View, props),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({children}) => children,
    SafeAreaConsumer: ({children}) => children({top: 0, right: 0, bottom: 0, left: 0}),
    SafeAreaView: ({children}) => children,
    useSafeAreaInsets: () => ({top: 0, right: 0, bottom: 0, left: 0}),
  };
});

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    NavigationContainer: ({children}) => children,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      replace: jest.fn(),
    }),
  };
});

jest.mock('@react-navigation/native-stack', () => {
  const React = require('react');
  return {
    createNativeStackNavigator: () => {
      const Navigator = ({children}) => React.createElement(React.Fragment, null, children);
      const Screen = () => null;
      return {Navigator, Screen};
    },
  };
});

jest.mock('@react-navigation/bottom-tabs', () => {
  const React = require('react');
  return {
    createBottomTabNavigator: () => {
      const Navigator = ({children}) => React.createElement(React.Fragment, null, children);
      const Screen = () => null;
      return {Navigator, Screen};
    },
  };
});
