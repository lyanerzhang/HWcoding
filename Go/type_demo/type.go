package main

import "fmt"

func printMap(m map[string]int) {
	for key, value := range m {
		fmt.Printf("key: %s, value: %d\n", key, value)
	}
}

func main() {
	var i int
	a := [5]int{1: 1, 2: 2}
	a[0] = 99
	for i = 0; i < len(a); i++ {
		fmt.Printf("a[%d] = %d\n", i, a[i])
	}
}
