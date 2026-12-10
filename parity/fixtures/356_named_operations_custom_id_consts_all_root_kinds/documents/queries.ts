const Q = /* GraphQL */ `query GetBotById($id: ID!) { bot(id: $id) { ...RobotCore } }`;
