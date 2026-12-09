/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RecordStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'DRAFT';

export type SearchFilter = {
  limit?: number | null | undefined;
  query?: string | null | undefined;
  status?: RecordStatus | null | undefined;
};

export type UpdatePrice007MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice007Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders017QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders017Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice027MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice027Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders037QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders037Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice047MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice047Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders057QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders057Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice067MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice067Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders077QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders077Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice087MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice087Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders097QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders097Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice107MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice107Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders117QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders117Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice127MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice127Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders137QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders137Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice147MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice147Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders157QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders157Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice167MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice167Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders177QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders177Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice187MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice187Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders197QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders197Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice207MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice207Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders217QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders217Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice227MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice227Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders237QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders237Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice247MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice247Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders377QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders377Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice387MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice387Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders397QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders397Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice407MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice407Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders417QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders417Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice427MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice427Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders437QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders437Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice447MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice447Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders457QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders457Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice467MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice467Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders477QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders477Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice487MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice487Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders497QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders497Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type ListOrders257QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders257Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice267MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice267Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders277QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders277Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice287MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice287Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders297QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders297Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice307MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice307Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders317QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders317Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice327MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice327Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders337QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders337Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice347MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice347Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders357QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders357Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice367MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice367Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type UpdatePrice003MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice003Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders013QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders013Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice023MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice023Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders033QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders033Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice043MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice043Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders053QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders053Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice063MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice063Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders073QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders073Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice083MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice083Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders093QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders093Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice103MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice103Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders113QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders113Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice123MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice123Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders133QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders133Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice143MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice143Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders153QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders153Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice163MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice163Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders173QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders173Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice183MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice183Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders193QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders193Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice203MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice203Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders213QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders213Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice223MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice223Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders233QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders233Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice243MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice243Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type UpdatePrice383MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice383Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders393QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders393Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice403MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice403Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders413QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders413Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice423MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice423Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders433QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders433Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice443MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice443Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders453QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders453Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice463MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice463Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders473QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders473Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice483MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice483Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders493QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders493Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type ListOrders253QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders253Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice263MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice263Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders273QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders273Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice283MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice283Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders293QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders293Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice303MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice303Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders313QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders313Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice323MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice323Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders333QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders333Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice343MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice343Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders353QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders353Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice363MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice363Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders373QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders373Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type ListOrders001QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders001Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice011MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice011Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders021QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders021Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice031MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice031Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders041QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders041Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice051MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice051Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders061QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders061Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice071MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice071Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders081QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders081Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice091MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice091Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders101QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders101Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice111MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice111Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders121QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders121Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice131MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice131Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders141QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders141Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice151MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice151Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders161QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders161Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice171MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice171Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders181QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders181Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice191MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice191Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders201QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders201Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice211MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice211Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders221QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders221Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice231MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice231Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders241QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders241Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type ListOrders381QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders381Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice391MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice391Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders401QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders401Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice411MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice411Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders421QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders421Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice431MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice431Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders441QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders441Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice451MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice451Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders461QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders461Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice471MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice471Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders481QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders481Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice491MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice491Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type UpdatePrice251MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice251Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders261QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders261Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice271MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice271Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders281QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders281Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice291MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice291Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders301QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders301Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice311MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice311Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders321QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders321Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice331MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice331Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders341QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders341Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice351MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice351Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders361QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders361Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice371MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice371Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders005QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders005Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice015MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice015Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders025QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders025Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice035MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice035Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders045QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders045Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice055MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice055Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders065QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders065Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice075MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice075Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders085QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders085Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice095MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice095Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders105QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders105Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice115MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice115Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders125QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders125Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice135MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice135Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders145QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders145Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice155MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice155Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders165QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders165Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice175MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice175Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders185QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders185Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice195MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice195Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders205QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders205Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice215MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice215Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders225QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders225Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice235MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice235Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders245QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders245Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type ListOrders385QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders385Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice395MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice395Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders405QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders405Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice415MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice415Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders425QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders425Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice435MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice435Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders445QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders445Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice455MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice455Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders465QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders465Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice475MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice475Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders485QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders485Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice495MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice495Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type UpdatePrice255MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice255Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders265QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders265Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice275MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice275Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders285QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders285Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice295MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice295Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders305QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders305Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice315MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice315Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders325QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders325Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice335MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice335Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders345QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders345Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice355MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice355Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders365QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders365Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice375MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice375Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type FetchAccount004QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount004Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog014QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog014Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount024QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount024Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog034QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog034Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount044QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount044Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog054QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog054Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount064QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount064Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog074QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog074Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount084QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount084Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog094QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog094Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount104QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount104Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog114QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog114Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount124QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount124Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog134QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog134Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount144QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount144Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog154QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog154Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount164QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount164Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog174QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog174Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount184QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount184Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog194QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog194Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount204QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount204Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog214QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog214Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount224QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount224Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog234QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog234Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount244QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount244Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type FetchAccount384QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount384Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog394QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog394Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount404QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount404Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog414QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog414Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount424QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount424Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog434QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog434Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount444QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount444Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog454QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog454Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount464QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount464Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog474QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog474Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount484QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount484Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog494QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog494Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type SearchCatalog254QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog254Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount264QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount264Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog274QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog274Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount284QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount284Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog294QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog294Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount304QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount304Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog314QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog314Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount324QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount324Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog334QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog334Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount344QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount344Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog354QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog354Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount364QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount364Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog374QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog374Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type SearchCatalog002QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog002Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount012QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount012Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog022QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog022Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount032QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount032Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog042QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog042Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount052QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount052Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog062QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog062Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount072QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount072Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog082QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog082Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount092QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount092Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog102QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog102Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount112QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount112Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog122QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog122Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount132QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount132Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog142QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog142Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount152QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount152Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog162QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog162Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount172QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount172Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog182QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog182Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount192QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount192Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog202QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog202Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount212QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount212Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog222QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog222Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount232QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount232Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog242QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog242Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type SearchCatalog382QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog382Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount392QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount392Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog402QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog402Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount412QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount412Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog422QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog422Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount432QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount432Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog442QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog442Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount452QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount452Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog462QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog462Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount472QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount472Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog482QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog482Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount492QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount492Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type FetchAccount252QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount252Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog262QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog262Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount272QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount272Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog282QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog282Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount292QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount292Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog302QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog302Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount312QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount312Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog322QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog322Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount332QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount332Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog342QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog342Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount352QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount352Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog362QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog362Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount372QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount372Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog010QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog010Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount020QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount020Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog030QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog030Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount040QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount040Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog050QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog050Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount060QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount060Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog070QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog070Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount080QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount080Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog090QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog090Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount100QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount100Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog110QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog110Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount120QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount120Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog130QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog130Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount140QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount140Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog150QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog150Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount160QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount160Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog170QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog170Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount180QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount180Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog190QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog190Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount200QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount200Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog210QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog210Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount220QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount220Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog230QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog230Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount240QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount240Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog250QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog250Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount380QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount380Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog390QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog390Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount400QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount400Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog410QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog410Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount420QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount420Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog430QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog430Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount440QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount440Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog450QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog450Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount460QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount460Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog470QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog470Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount480QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount480Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog490QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog490Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount500QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount500Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type FetchAccount260QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount260Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog270QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog270Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount280QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount280Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog290QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog290Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount300QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount300Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog310QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog310Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount320QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount320Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog330QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog330Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount340QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount340Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog350QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog350Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount360QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount360Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog370QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog370Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type SearchCatalog006QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog006Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount016QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount016Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog026QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog026Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount036QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount036Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog046QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog046Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount056QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount056Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog066QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog066Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount076QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount076Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog086QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog086Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount096QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount096Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog106QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog106Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount116QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount116Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog126QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog126Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount136QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount136Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog146QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog146Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount156QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount156Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog166QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog166Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount176QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount176Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog186QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog186Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount196QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount196Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog206QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog206Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount216QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount216Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog226QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog226Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount236QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount236Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog246QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog246Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount376QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount376Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog386QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog386Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount396QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount396Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog406QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog406Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount416QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount416Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog426QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog426Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount436QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount436Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog446QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog446Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount456QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount456Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog466QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog466Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount476QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount476Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog486QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog486Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount496QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount496Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type FetchAccount256QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount256Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog266QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog266Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount276QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount276Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog286QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog286Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount296QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount296Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog306QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog306Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount316QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount316Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog326QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog326Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount336QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount336Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog346QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog346Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount356QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount356Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog366QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog366Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount008QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount008Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog018QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog018Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount028QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount028Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog038QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog038Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount048QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount048Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog058QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog058Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount068QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount068Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog078QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog078Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount088QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount088Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog098QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog098Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount108QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount108Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog118QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog118Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount128QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount128Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog138QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog138Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount148QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount148Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog158QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog158Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount168QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount168Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog178QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog178Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount188QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount188Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog198QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog198Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount208QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount208Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog218QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog218Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount228QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount228Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog238QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog238Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount248QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount248Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog378QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog378Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount388QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount388Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog398QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog398Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount408QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount408Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog418QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog418Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount428QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount428Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog438QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog438Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount448QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount448Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog458QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog458Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount468QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount468Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog478QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog478Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount488QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount488Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog498QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog498Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type SearchCatalog258QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog258Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount268QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount268Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog278QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog278Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount288QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount288Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog298QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog298Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount308QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount308Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog318QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog318Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount328QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount328Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog338QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog338Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount348QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount348Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type SearchCatalog358QueryVariables = Exact<{
  query: string;
}>;


export type SearchCatalog358Query = { search: Array<
    | { __typename: 'Account', id: string, name: string }
    | { __typename: 'Order', id: string, code: string, status: RecordStatus }
    | { __typename: 'Product', id: string, sku: string, title: string, metadata: Record<string, unknown> | null }
  > };

export type FetchAccount368QueryVariables = Exact<{
  id: string | number;
}>;


export type FetchAccount368Query = { account: { id: string, name: string, email: string, status: RecordStatus, updatedAt: string } | null };

export type ListOrders009QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders009Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice019MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice019Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders029QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders029Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice039MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice039Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders049QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders049Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice059MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice059Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders069QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders069Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice079MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice079Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders089QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders089Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice099MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice099Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders109QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders109Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice119MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice119Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders129QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders129Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice139MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice139Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders149QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders149Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice159MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice159Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders169QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders169Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice179MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice179Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders189QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders189Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice199MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice199Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders209QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders209Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice219MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice219Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders229QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders229Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice239MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice239Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders249QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders249Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice379MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice379Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders389QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders389Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice399MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice399Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders409QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders409Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice419MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice419Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders429QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders429Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice439MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice439Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders449QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders449Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice459MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice459Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders469QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders469Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice479MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice479Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders489QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders489Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice499MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice499Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type UpdatePrice259MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice259Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders269QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders269Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice279MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice279Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders289QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders289Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice299MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice299Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders309QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders309Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice319MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice319Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders329QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders329Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice339MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice339Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders349QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders349Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };

export type UpdatePrice359MutationVariables = Exact<{
  sku: string;
  priceCents: number;
}>;


export type UpdatePrice359Mutation = { updateProductPrice: { id: string, sku: string, priceCents: number, tags: Array<string>, updatedAt: string } | null };

export type ListOrders369QueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
}>;


export type ListOrders369Query = { orders: Array<{ id: string, code: string, status: RecordStatus, customer: { id: string, name: string }, lines: Array<{ id: string, quantity: number, product: { sku: string, title: string, priceCents: number } }> }> };
