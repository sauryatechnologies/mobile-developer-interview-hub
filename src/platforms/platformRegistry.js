import { javascriptModule } from './react-native/data/modules/javascript/module'
import { javascriptQuestions } from './react-native/data/modules/javascript/questions'
import { javascriptQuizQuestions } from './react-native/data/modules/javascript/quizQuestions'
import { typescriptModule } from './react-native/data/modules/typescript/module'
import { typescriptQuestions } from './react-native/data/modules/typescript/questions'
import { typescriptQuizQuestions } from './react-native/data/modules/typescript/quizQuestions'
import { reactNativeModule } from './react-native/data/modules/react-native/module'
import { reactNativeQuestions } from './react-native/data/modules/react-native/questions'
import { reactNativeQuizQuestions } from './react-native/data/modules/react-native/quizQuestions'

import { nativeIosModule } from './native-ios/data/module'
import { nativeIosQuestions } from './native-ios/data/questions'
import { nativeIosQuizQuestions } from './native-ios/data/quizQuestions'
import { androidModule } from './android/data/module'
import { androidQuestions } from './android/data/questions'
import { androidQuizQuestions } from './android/data/quizQuestions'
import { flutterModule } from './flutter/data/module'
import { flutterQuestions } from './flutter/data/questions'
import { flutterQuizQuestions } from './flutter/data/quizQuestions'

export const platformRegistry = [
  {
    module: javascriptModule,
    questions: javascriptQuestions,
    quizQuestions: javascriptQuizQuestions,
    route: '/javascript',
  },
  {
    module: typescriptModule,
    questions: typescriptQuestions,
    quizQuestions: typescriptQuizQuestions,
    route: '/typescript',
  },
  {
    module: reactNativeModule,
    questions: reactNativeQuestions,
    quizQuestions: reactNativeQuizQuestions,
    route: '/react-native',
  },
  {
    module: nativeIosModule,
    questions: nativeIosQuestions,
    quizQuestions: nativeIosQuizQuestions,
    route: '/native-ios',
  },
  {
    module: androidModule,
    questions: androidQuestions,
    quizQuestions: androidQuizQuestions,
    route: '/android',
  },
  {
    module: flutterModule,
    questions: flutterQuestions,
    quizQuestions: flutterQuizQuestions,
    route: '/flutter',
  },
]

export function getPlatformById(moduleId) {
  return platformRegistry.find((entry) => entry.module.id === moduleId)
}
