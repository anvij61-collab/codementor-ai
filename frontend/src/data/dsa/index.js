import { arraysStringsTopics } from './topics/arrays-strings'
import { foundationTopics } from './topics/foundation'
import { searchingTopics } from './topics/searching'
import { DSA_LEARNING_CONTENT } from './learning-content'

const existingTopics = [...foundationTopics, ...arraysStringsTopics].map((topic) => ({
  ...topic,
  ...DSA_LEARNING_CONTENT[topic.id],
}))

export const DSA_TOPICS = [...existingTopics, ...searchingTopics]
export const DSA_TOPIC_MAP = Object.fromEntries(DSA_TOPICS.map((topic) => [topic.id, topic]))
