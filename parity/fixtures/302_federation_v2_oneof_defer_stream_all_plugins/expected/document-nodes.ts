import gql from 'graphql-tag';
export const VideoTranscript = /*#__PURE__*/ gql`
    fragment VideoTranscript on Video {
  transcript
}
    `;
export const WatchVideo = /*#__PURE__*/ gql`
    query WatchVideo($lookup: MediaLookupInput!) {
  video(lookup: $lookup) {
    id
    slug
    quality
    ...VideoTranscript @defer(label: "transcript")
    chapters @stream(initialCount: 2, label: "chapters") {
      index
      title
    }
  }
}
    ${VideoTranscript}`;