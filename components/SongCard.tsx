import styled from "styled-components";

/*
  Component: SongCard
  Responsible for: Emily Goyal
  Logic: displays one song with its album image, details, and audio preview
*/

export interface Song {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl?: string;
}

interface Props {
  song: Song;
}

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  min-width: 0;
  padding: 16px;
  box-sizing: border-box;

  border-radius: 16px;
  text-align: center;
  background: rgba(255, 255, 255, 0.2);
`;

const Img = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  object-fit: cover;
`;

const Title = styled.h3`
  margin: 12px 0 4px;
  font-size: clamp(16px, 2vw, 20px);
  word-break: break-word;
`;

const Text = styled.p`
  margin: 2px 0;
  font-size: clamp(13px, 1.5vw, 16px);
  word-break: break-word;
`;

const Audio = styled.audio`
  width: 100%;
  margin-top: auto;
  padding-top: 12px;
`;

export default function SongCard({ song }: Props) {
  return (
    <Card>
      <Img
        src={song.artworkUrl100.replace("100x100", "600x600")}
        alt={song.trackName}
        onError={(e) => {
          (e.target as HTMLImageElement).src = song.artworkUrl100;
        }}
      />

      <Title>{song.trackName}</Title>
      <Text>{song.artistName}</Text>
      <Text>{song.collectionName}</Text>

      {song.previewUrl && (
        <Audio controls>
          <source src={song.previewUrl} type="audio/mpeg" />
        </Audio>
      )}
    </Card>
  );
}