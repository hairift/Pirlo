package api

import "github.com/hairift/Pirlo/apps/desktop/internal/netcfg"

var (
	appHTTPTransport         = netcfg.NewTransport(netcfg.TransportOptions{})
	appInsecureHTTPTransport = netcfg.NewTransport(netcfg.TransportOptions{SkipTLSVerification: true})
)
