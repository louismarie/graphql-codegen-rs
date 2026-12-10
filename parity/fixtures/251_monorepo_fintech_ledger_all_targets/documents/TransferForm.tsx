const M = /* GraphQL */ `
  mutation PostLedgerTransfer($input: PostTransferInput!) {
    postTransfer(input: $input) {
      id
      amount
      side
      postedAt
    }
  }
`;
export default M;
