import React, { useState } from 'react';
import { Panel, PanelHeader, Button, Div } from '@vkontakte/vkui';
import bridge from '@vkontakte/vk-bridge';

export default function StoryPanel({ id }) {
  const [loading, setLoading] = useState(false);

  const openStory = async () => {
    setLoading(true);

    try {
      const res = await fetch('https://api.thecatapi.com/v1/images/search');
      const data = await res.json();
      const imageUrl = data[0]?.url;
      if (!imageUrl) throw new Error('Failed to fetch image URL');

      const textRes = await fetch('https://api.quotable.io/random');
      const textData = await textRes.json();
      const randomText = textData.content;

      await bridge.send('VKWebAppShowStoryBox', {
        background_type: 'image',
        url: imageUrl,
        stickers: [{ type: 'text', text: randomText }],
      });
    } catch (err) {
      console.error('Failed to open story', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Panel id={id}>
      <PanelHeader>Stories VK</PanelHeader>
      <Div>
        <Button onClick={openStory} loading={loading}>
          Create Story
        </Button>
      </Div>
    </Panel>
  );
}
