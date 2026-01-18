import React from 'react';
import { Button, Div } from '@vkontakte/vkui';
import { useActiveVkuiLocation } from '@vkontakte/vk-mini-apps-router';
import { DEFAULT_VIEW_PANELS } from '../routes';

export const MainPanel = ({ id }) => {
  const { setActivePanel } = useActiveVkuiLocation();

  return (
    <Div>
      <Button onClick={() => setActivePanel(DEFAULT_VIEW_PANELS.STORY)}>
        Go to stories
      </Button>
    </Div>
  );
};
