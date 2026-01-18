import React, { useState } from 'react';
import { Panel, Button, Group, Card, Snackbar } from '@vkontakte/vkui';
import bridge from '@vkontakte/vk-bridge';

const Home = ({ id }) => {
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState(null);
  const [testData, setTestData] = useState(null);

  const getRandomQuote = async () => {
    const res = await fetch('https://dummyjson.com/quotes/random');
    const data = await res.json();
    return `${data.quote}\n\n— ${data.author}`;
  };

  const showSnackbar = (text) => {
    setSnackbar(<Snackbar onClose={() => setSnackbar(null)}>{text}</Snackbar>);
    setTimeout(() => setSnackbar(null), 3000);
  };

  const createQuoteImage = (text) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    canvas.width = 1080;
    canvas.height = 1080;

    ctx.fillStyle = 'transparent';
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fontSize = 48;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const maxWidth = canvas.width - 100;
    const lineHeight = fontSize * 1.4;
    let y = canvas.height / 2;

    const paragraphs = text.split('\n');
    const lines = [];

    paragraphs.forEach((paragraph) => {
      const words = paragraph.split(' ');
      let currentLine = words[0];
      for (let i = 1; i < words.length; i++) {
        const word = words[i];
        const width = ctx.measureText(currentLine + ' ' + word).width;
        if (width < maxWidth) {
          currentLine += ' ' + word;
        } else {
          lines.push(currentLine);
          currentLine = word;
        }
      }
      lines.push(currentLine);
    });

    const totalHeight = lines.length * lineHeight;
    y = y - totalHeight / 2 + lineHeight / 2;

    ctx.shadowColor = 'black';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 4;

    lines.forEach((line, i) => {
      const currentY = y + i * lineHeight;
      ctx.strokeStyle = 'black';
      ctx.strokeText(line, canvas.width / 2, currentY);
      ctx.fillStyle = 'white';
      ctx.fillText(line, canvas.width / 2, currentY);
    });

    return canvas.toDataURL('image/png');
  };

  const handleTestFetch = async () => {
    setLoading(true);
    setTestData(null);
    try {
      const quote = await getRandomQuote();
      setTestData(quote);
    } catch (e) {
      showSnackbar('Error fetching quote');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openStoryEditor = async () => {
    setLoading(true);
    try {
      const quote = await getRandomQuote();
      const stickerBase64 = createQuoteImage(quote);

      await bridge.send('VKWebAppShowStoryBox', {
        background_type: 'none',
        stickers: [
          {
            sticker_type: 'renderable',
            sticker: {
              content_type: 'image',
              url: stickerBase64,
              transform: {
                relation_width: 0.8,
                translation_y: 0,
                gravity: 'center'
              },
              clickable_zones: [],
            },
          },
        ],
      });

      showSnackbar('The story has been successfully created');
    } catch (e) {
      console.error(e);
      showSnackbar('Failed to create story');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Panel id={id}>
      <Group>
        <Card style={{ padding: 20, margin: 16, textAlign: 'center' }}>
          <div style={{ marginBottom: 16 }}>Story with a random quote</div>

          <Button size="l" stretched onClick={openStoryEditor} loading={loading} disabled={loading}>
            Create story with a quote
          </Button>

          {testData && (
            <div
              style={{
                marginTop: 16,
                padding: 12,
                borderRadius: 8,
                textAlign: 'left',
                whiteSpace: 'pre-wrap',
                fontSize: 18,
              }}
            >
              {testData}
            </div>
          )}
        </Card>
      </Group>
      {snackbar}
    </Panel>
  );
};

export default Home;
