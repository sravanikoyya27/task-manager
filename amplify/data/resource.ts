import { type ClientSchema, a, defineData } from '@aws-amplify/backend'

/**
 * Data schema for the task manager.
 * One model — Task — with owner-based authorization so each signed-in
 * user can only read and write the tasks they created.
 * @see https://docs.amplify.aws/react/build-a-backend/data/
 */
const schema = a.schema({
  Task: a
    .model({
      title: a.string().required(),
      description: a.string(),
      dueDate: a.date(),
      priority: a.enum(['LOW', 'MEDIUM', 'HIGH']),
      status: a.enum(['OPEN', 'COMPLETED']),
      completedAt: a.datetime(),
    })
    .authorization((allow) => [allow.owner()]),
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    // Signed-in users authenticate with their Cognito user pool session.
    defaultAuthorizationMode: 'userPool',
  },
})
