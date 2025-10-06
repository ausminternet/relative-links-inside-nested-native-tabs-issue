import { Button, Text, View } from 'react-native'

import { Link } from 'expo-router'

export default function TabOneScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Tab One</Text>

      <Link href="./example-one" asChild>
        <Button title="Open example one relative" />
      </Link>
      <Link href="/tabs/one/example-one" asChild>
        <Button title="Open example one absolute" />
      </Link>
      <Link href="../../example-two" asChild>
        <Button title="Open example two in root relative" />
      </Link>
    </View>
  )
}
