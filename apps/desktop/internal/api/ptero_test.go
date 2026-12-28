package api

import (
	"github.com/hairift/Pirlo/apps/desktop/internal/model"
	"testing"
)

func TestPteroGratis(t *testing.T) {
	katalog := []model.AiConnectionModel{{ID: "premium"}}
	for i := len(modelPtero) - 1; i >= 0; i-- {
		katalog = append(katalog, model.AiConnectionModel{ID: modelPtero[i]})
	}
	hasil := saringPtero(append(katalog, katalog...))
	if len(hasil) != 6 || !hasil[0].Recommended {
		t.Fatalf("katalog salah: %+v", hasil)
	}
	for i, item := range hasil {
		if item.ID != modelPtero[i] {
			t.Fatal(item.ID)
		}
	}
	if len(saringPtero(nil)) != 0 || SimpanPtero(" ") == nil {
		t.Fatal("data kosong diterima")
	}
}

func TestPteroBatas(t *testing.T) {
	if modelPteroDiizinkan("premium") || !modelPteroDiizinkan(modelPtero[0]) {
		t.Fatal("filter model tidak berlaku")
	}
	if aiConnectionKeyHint("x") != "…" {
		t.Fatal("petunjuk membuka kunci")
	}
	_, err := buildSavedAiConnection(model.AiConnectionInput{Kind: model.AiConnectionCompatible, BaseURL: alamatPtero}, nil)
	if err == nil {
		t.Fatal("kunci kosong diterima")
	}
}
