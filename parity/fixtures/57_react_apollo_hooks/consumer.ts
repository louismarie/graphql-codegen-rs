import {
  useCreateTaskMutation,
  useGetTaskQuery,
  useListTasksLazyQuery,
  useListTasksQuery,
  useOnTaskChangedSubscription,
  useServerVersionQuery,
} from './hooks';

export async function verifyReactApolloHooks() {
  const version = useServerVersionQuery();
  const ver: string | undefined = version.data?.serverVersion;

  const list = useListTasksQuery({ variables: { state: 'IN_PROGRESS' } });
  const firstTitle: string | undefined = list.data?.tasks[0]?.title;

  const [loadTasks, lazyState] = useListTasksLazyQuery();
  await loadTasks({ variables: { state: 'TODO' } });
  const lazyCount: number | undefined = lazyState.data?.tasks.length;

  const detail = useGetTaskQuery({ variables: { id: 'task_42' } });
  const skipped = useGetTaskQuery({ skip: true });
  const detailTitle: string | undefined = detail.data?.task?.title;
  const skippedLoading: boolean = skipped.loading;

  const [createTask, mutState] = useCreateTaskMutation();
  const res = await createTask({ variables: { input: { title: 'Ship hooks', state: 'DONE' } } });
  const createdId: string | undefined = res.data?.createTask.id;

  const sub = useOnTaskChangedSubscription({ variables: { taskId: 'task_42' } });
  const changedTitle: string | undefined = sub.data?.taskChanged.title;

  return {
    ver,
    firstTitle,
    lazyCount,
    detailTitle,
    skippedLoading,
    createdId,
    mutCalled: mutState.called,
    changedTitle,
  };
}
