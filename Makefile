.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1261 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1261 demo
grafico:
	./bin/ara1261 grafico assets/grafico.svg
serve:
	./bin/ara1261 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1261 grafico /tmp/ara1261-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1261-grafico-check.svg
	./bin/ara1261 demo > /dev/null
	./bin/ara1261 diagnose exemplo/clausulas.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
