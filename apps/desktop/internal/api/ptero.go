package api

import (
	"errors"
	"strings"

	"github.com/hairift/Pirlo/apps/desktop/internal/model"
)

const alamatPtero = "https://ptero.pro/wp-json/mlp/v1"

// Hanya tawarkan model yang termasuk dalam daftar gratis pengguna.
var modelPtero = []string{
	"gpt-6-luna:voyageage",
	"gpt-6.1-terra:voyageage",
	"sensenova-6.8-flash-lite:sensenova",
	"nemotron-3.5-super-vl:nvidia",
	"agnes-3.0-flash:agnes",
	"agnes-2.5-flash:agnes",
}

func saringPtero(katalog []model.AiConnectionModel) []model.AiConnectionModel {
	hasil := make([]model.AiConnectionModel, 0, len(modelPtero))
	for _, id := range modelPtero {
		for _, item := range katalog {
			if item.ID == id {
				item.Recommended = id == modelPtero[0]
				hasil = append(hasil, item)
				break
			}
		}
	}
	return hasil
}

// Sambungan lain dan pilihan model yang sudah tersimpan tidak ditimpa.
func SimpanPtero(kunci string) error {
	if strings.TrimSpace(kunci) == "" {
		return errors.New("kunci Ptero kosong")
	}
	daftar, err := loadSavedAiConnections()
	if err != nil {
		return err
	}
	masukan := model.AiConnectionInput{Kind: model.AiConnectionCompatible, Label: "Ptero AI", BaseURL: alamatPtero, Model: modelPtero[0], Key: kunci}
	for _, sambungan := range daftar {
		if sambungan.Kind == masukan.Kind && sambungan.BaseURL == alamatPtero && sambungan.Label == masukan.Label {
			masukan.ID = sambungan.ID
			masukan.Model = sambungan.Model
			break
		}
	}
	_, _, err = upsertAiConnection(masukan)
	return err
}

func modelPteroDiizinkan(id string) bool {
	for _, nama := range modelPtero {
		if nama == id {
			return true
		}
	}
	return false
}
