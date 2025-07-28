import React, { useRef, useState } from 'react'
import {
  View,
  Text,
  Button,
  Image,
  ScrollView,
  Dimensions,
  StatusBar,
  StyleSheet,
  TouchableOpacity
} from 'react-native'
import { useRouter } from 'expo-router'

const slides = [
  {
    image: require('../../assets/images/women.jpg'),
    heading: 'Welcome !',
    text: "We will assist you in efficiently and easily scheduling appointments with Teachers. Let's get started!"
  },
  {
    image: require('../../assets/images/ice.jpg'),
    heading: 'Choose Specialization',
    text: 'Select the medical specialization you need so we can tailor your experience.'
  },
  {
    image: require('../../assets/images/boat.jpg'),
    heading: 'Make your Planner',
    text: 'Choose a suitable time table and plan your day accordingly for the best results!!'
  }
]

const { width, height } = Dimensions.get('window')
const imageHeight = height * 0.6
const contentHeight = height * 0.4

export default function WelcomeScreen() {
  const router = useRouter()
  const scrollRef = useRef<ScrollView>(null)
  const [index, setIndex] = useState(0)

  const onScroll = (e: any) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / width)
    setIndex(newIndex)
  }

  const handleNext = () => {
    if (index < slides.length - 1) {
      const nextIndex = index + 1
      setIndex(nextIndex)
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true })
    } else {
      // router.replace('/(tabs)')
    }
  }

  const handleSkip = () => {
    const lastIndex = slides.length - 1
    setIndex(lastIndex)
    scrollRef.current?.scrollTo({ x: lastIndex * width, animated: true })
  }

  const handleGetStarted = () => {
    router.navigate('/auth' as any)
  }

  const isLastSlide = index === slides.length - 1

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <View style={styles.imageContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
        >
          {slides.map((slide, i) => (
            <Image
              key={i}
              source={slide.image}
              style={styles.image}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        <View style={styles.dotsContainer}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === index ? 'blue' : 'gray' }
              ]}
            />
          ))}
        </View>

       <View>
        <Text style={styles.heading}>{slides[index].heading}</Text>
        <Text style={styles.description}>{slides[index].text}</Text>
       </View>

        {isLastSlide ? (
          <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.actions}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  imageContainer: {
    height: imageHeight
  },
  image: {
    width,
    height: imageHeight
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    justifyContent: "space-evenly"
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16
  },
  dot: {
    width: 32,
    height: 4,
    borderRadius: 2
  },
  heading: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 12
  },
  description: {
    fontSize: 25,
    color: 'gray',
    marginBottom: 24,
    lineHeight: 28
  },
  getStartedButton: {
    backgroundColor: '#1E90FF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center'
  },
  nextButton: {
    flex: 1,
    backgroundColor: '#1E90FF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 8
  },
  skipButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'gray',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 18
  },
  skipText: {
    color: 'gray',
    fontWeight: '600',
    fontSize: 18
  }
})