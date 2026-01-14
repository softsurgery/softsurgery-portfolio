import { CollectionSlug, DataFromCollectionSlug, PayloadRequest } from 'payload'

type AutoIncrementOptions = {
  collection: string
  field: string
  startAt?: number
}

export const autoIncrement =
  ({ collection, field, startAt = 1 }: AutoIncrementOptions) =>
  async ({
    data,
    req,
    operation,
  }: {
    data: Record<string, unknown>
    req: PayloadRequest
    operation: string
  }) => {
    // Only increment on create
    if (operation !== 'create') {
      return data
    }

    // If field is already set, don't override it
    if (data[field] !== undefined && data[field] !== null) {
      return data
    }

    const result = await req.payload.find({
      collection: collection as CollectionSlug,
      sort: `-${field}`,
      limit: 1,
      depth: 0,
    })

    const lastValue =
      result.docs.length > 0
        ? result.docs[0][field as keyof DataFromCollectionSlug<CollectionSlug>]
        : startAt - 1

    return {
      ...data,
      [field]: (lastValue as number) + 1,
    }
  }
