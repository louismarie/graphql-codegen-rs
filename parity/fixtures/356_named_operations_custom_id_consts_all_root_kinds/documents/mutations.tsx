import { gql } from '@apollo/client'; const M = gql`mutation DispatchBot($botId: ID!, $target: MissionTargetInput!) { assignMission(botId: $botId, target: $target) { ...RobotCore } }`;
