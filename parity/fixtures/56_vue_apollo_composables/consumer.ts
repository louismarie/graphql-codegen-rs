import { ref } from 'vue';
import {
  useCreateProjectMutation,
  useGetProjectQuery,
  useHealthCheckQuery,
  useListProjectsLazyQuery,
  useListProjectsQuery,
  useOnProjectUpdatedSubscription,
} from './composables';

export async function verifyVueApolloComposables() {
  const health = useHealthCheckQuery({ fetchPolicy: 'network-only' });
  const healthStr: string | undefined = health.result.value?.health;

  const list = useListProjectsQuery({ status: 'ACTIVE' });
  const firstProjectName: string | undefined = list.result.value?.projects[0]?.name;

  const lazy = useListProjectsLazyQuery();
  await lazy.load(null, { status: 'DRAFT' });

  const projectId = ref({ id: 'proj_1' });
  const byRef = useGetProjectQuery(projectId, () => ({ enabled: true }));
  const byGetter = useGetProjectQuery(() => ({ id: 'proj_2' }));
  const detailName: string | undefined = byRef.result.value?.project?.name;
  const getterName: string | undefined = byGetter.result.value?.project?.name;

  const { mutate } = useCreateProjectMutation();
  const created = await mutate({ input: { name: 'Apollo Vue', status: 'ACTIVE' } });
  const createdId: string | undefined = created?.data?.createProject.id;

  const sub = useOnProjectUpdatedSubscription({ projectId: 'proj_1' });
  const subStatus: string | undefined = sub.result.value?.projectUpdated.status;

  return { healthStr, firstProjectName, detailName, getterName, createdId, subStatus };
}
