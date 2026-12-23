// GROKROUTER — Concurrent evaluator (Go)
package main

import (
	"fmt"
	"sync"
)

type Route struct {
	Name    string
	Cost    float64
	Latency int
}

func evaluate(routes []Route, wg *sync.WaitGroup, out chan<- string) {
	defer wg.Done()
	best := routes[0]
	for _, r := range routes[1:] {
		if r.Cost < best.Cost {
			best = r
		}
	}
	out <- fmt.Sprintf("Lowest cost: %s (%.2f)", best.Name, best.Cost)
}

func main() {
	routes := []Route{{"Grok Fast", 0.8, 180}, {"Local", 0.1, 90}, {"Batch", 0.3, 2400}}
	out := make(chan string, 1)
	var wg sync.WaitGroup
	wg.Add(1)
	go evaluate(routes, &wg, out)
	wg.Wait()
	close(out)
	fmt.Println(<-out)
}
