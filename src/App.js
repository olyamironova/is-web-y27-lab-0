import React, { useState, useEffect } from 'react';
import { View, AppRoot, ConfigProvider, AdaptivityProvider, SplitLayout, SplitCol, ScreenSpinner } from '@vkontakte/vkui';
import bridge from '@vkontakte/vk-bridge';
import Home from './panels/Home';
import '@vkontakte/vkui/dist/vkui.css';

export const DEFAULT_PANEL = 'home';

export const App = () => {
  const [activePanel, setActivePanel] = useState(DEFAULT_PANEL);
  const [fetchedUser, setFetchedUser] = useState(null);
  const [popout, setPopout] = useState(<ScreenSpinner />);

  useEffect(() => {
    async function initVK() {
      try {
        await bridge.send('VKWebAppInit');
        const user = await bridge.send('VKWebAppGetUserInfo');
        setFetchedUser(user);
      } catch (err) {
        console.error(err);
      } finally {
        setPopout(null);
      }
    }
    initVK();
  }, []);

  return (
    <ConfigProvider>
      <AdaptivityProvider>
        <AppRoot>
          <SplitLayout>
            <SplitCol>
              <View activePanel={activePanel} popout={popout}>
                <Home id="home" />
              </View>
            </SplitCol>
          </SplitLayout>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
};
